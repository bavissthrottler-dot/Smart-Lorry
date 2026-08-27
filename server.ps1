# Simple Static HTTP Server for SmartLorry
param(
    [int]$Port = 8085
)

$Root = $PSScriptRoot
$Listener = New-Object System.Net.HttpListener
$Listener.Prefixes.Add("http://localhost:$Port/")
$Listener.Prefixes.Add("http://127.0.0.1:$Port/")

try {
    $Listener.Start()
    Write-Host "SmartLorry server successfully started at http://localhost:$Port/"
    Write-Host "Serving files from $Root"
    Write-Host "Press Ctrl+C to terminate."

    while ($Listener.IsListening) {
        $Context = $Listener.GetContext()
        $Request = $Context.Request
        $Response = $Context.Response

        $UrlPath = $Request.Url.LocalPath
        if ($UrlPath -eq "/" -or [string]::IsNullOrWhiteSpace($UrlPath)) {
            $UrlPath = "/index.html"
        }

        # Normalize path
        $CleanPath = $UrlPath.TrimStart('/').Replace('/', [System.IO.Path]::DirectorySeparatorChar)
        $FilePath = [System.IO.Path]::Combine($Root, $CleanPath)

        if ([System.IO.File]::Exists($FilePath)) {
            $Ext = [System.IO.Path]::GetExtension($FilePath).ToLowerInvariant()
            $ContentType = switch ($Ext) {
                ".html" { "text/html; charset=utf-8" }
                ".htm"  { "text/html; charset=utf-8" }
                ".css"  { "text/css; charset=utf-8" }
                ".js"   { "application/javascript; charset=utf-8" }
                ".json" { "application/json; charset=utf-8" }
                ".png"  { "image/png" }
                ".jpg"  { "image/jpeg" }
                ".jpeg" { "image/jpeg" }
                ".gif"  { "image/gif" }
                ".svg"  { "image/svg+xml" }
                ".ico"  { "image/x-icon" }
                ".woff" { "font/woff" }
                ".woff2"{ "font/woff2" }
                ".ttf"  { "font/ttf" }
                Default { "application/octet-stream" }
            }

            try {
                $Bytes = [System.IO.File]::ReadAllBytes($FilePath)
                $Response.ContentType = $ContentType
                $Response.ContentLength64 = $Bytes.Length
                $Response.StatusCode = 200
                $Response.AddHeader("Access-Control-Allow-Origin", "*")
                if ($Request.HttpMethod -ne "HEAD") {
                    $Response.OutputStream.Write($Bytes, 0, $Bytes.Length)
                }
            }
            catch {
                $Response.StatusCode = 500
            }
        }
        else {
            $Response.StatusCode = 404
            $NotFoundBytes = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found: $UrlPath")
            $Response.ContentType = "text/plain; charset=utf-8"
            $Response.ContentLength64 = $NotFoundBytes.Length
            if ($Request.HttpMethod -ne "HEAD") {
                $Response.OutputStream.Write($NotFoundBytes, 0, $NotFoundBytes.Length)
            }
        }

        $Response.OutputStream.Close()
    }
}
catch {
    Write-Error "Server error: $_"
}
finally {
    if ($Listener -and $Listener.IsListening) {
        $Listener.Stop()
    }
    if ($Listener) {
        $Listener.Close()
    }
}
