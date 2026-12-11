param(
    [int]$Port = 8080
)

$Root = $PSScriptRoot
$MimeTypes = @{
    ".html" = "text/html; charset=utf-8"
    ".htm"  = "text/html; charset=utf-8"
    ".js"   = "application/javascript; charset=utf-8"
    ".css"  = "text/css; charset=utf-8"
    ".json" = "application/json; charset=utf-8"
    ".svg"  = "image/svg+xml"
    ".png"  = "image/png"
    ".jpg"  = "image/jpeg"
    ".jpeg" = "image/jpeg"
    ".ico"  = "image/x-icon"
    ".txt"  = "text/plain; charset=utf-8"
    ".md"   = "text/markdown; charset=utf-8"
}

$Listener = [System.Net.Sockets.TcpListener]::new([System.Net.IPAddress]::Any, $Port)
$Listener.Start()
Write-Output "Serving $Root on http://0.0.0.0:$Port"

try {
    while ($true) {
        $Client = $Listener.AcceptTcpClient()
        try {
            $Stream = $Client.GetStream()
            $Reader = [System.IO.StreamReader]::new($Stream, [System.Text.Encoding]::ASCII, $false, 4096, $true)
            $RequestLine = $Reader.ReadLine()
            if ([string]::IsNullOrWhiteSpace($RequestLine)) { continue }

            while ($true) {
                $HeaderLine = $Reader.ReadLine()
                if ([string]::IsNullOrEmpty($HeaderLine)) { break }
            }

            $Parts = $RequestLine.Split(' ')
            $Method = $Parts[0]
            $RawPath = if ($Parts.Length -ge 2) { $Parts[1] } else { "/" }
            $CleanPath = ($RawPath -split '\?')[0]
            $CleanPath = [System.Uri]::UnescapeDataString($CleanPath).TrimStart('/')
            if ([string]::IsNullOrEmpty($CleanPath)) { $CleanPath = "index.html" }

            $FullPath = [System.IO.Path]::GetFullPath((Join-Path $Root $CleanPath))
            $RootFull = [System.IO.Path]::GetFullPath($Root)

            if (-not $FullPath.StartsWith($RootFull, [System.StringComparison]::OrdinalIgnoreCase) -or -not (Test-Path $FullPath -PathType Leaf)) {
                $Body = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found")
                $Headers = "HTTP/1.1 404 Not Found`r`nContent-Type: text/plain; charset=utf-8`r`nContent-Length: $($Body.Length)`r`nConnection: close`r`n`r`n"
                $HeaderBytes = [System.Text.Encoding]::ASCII.GetBytes($Headers)
                $Stream.Write($HeaderBytes, 0, $HeaderBytes.Length)
                $Stream.Write($Body, 0, $Body.Length)
                continue
            }

            $Ext = [System.IO.Path]::GetExtension($FullPath).ToLowerInvariant()
            $ContentType = if ($MimeTypes.ContainsKey($Ext)) { $MimeTypes[$Ext] } else { "application/octet-stream" }
            $FileBytes = [System.IO.File]::ReadAllBytes($FullPath)

            $Headers = "HTTP/1.1 200 OK`r`nContent-Type: $ContentType`r`nContent-Length: $($FileBytes.Length)`r`nCache-Control: no-cache`r`nConnection: close`r`n`r`n"
            $HeaderBytes = [System.Text.Encoding]::ASCII.GetBytes($Headers)
            $Stream.Write($HeaderBytes, 0, $HeaderBytes.Length)
            if ($Method -ne "HEAD") {
                $Stream.Write($FileBytes, 0, $FileBytes.Length)
            }
        } catch {
            # Ignore per-connection errors so server stays alive
        } finally {
            $Client.Close()
        }
    }
} finally {
    $Listener.Stop()
}
