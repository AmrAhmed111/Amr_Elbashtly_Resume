<?php

namespace App\Services;

use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class NativeWebpConverter
{
    public function storeAsWebp(
        UploadedFile $file,
        string $directory = 'projects',
        int $maxWidth = 1600,
        int $quality = 82
    ): string {
        if (! function_exists('imagewebp')) {
            throw new \RuntimeException('PHP GD WebP support is not enabled on this server.');
        }

        $sourcePath = $file->getRealPath();
        $mime = $file->getMimeType();

        $srcImage = match ($mime) {
            'image/jpeg', 'image/jpg' => imagecreatefromjpeg($sourcePath),
            'image/png' => imagecreatefrompng($sourcePath),
            'image/webp' => imagecreatefromwebp($sourcePath),
            'image/gif' => imagecreatefromgif($sourcePath),
            default => throw new \InvalidArgumentException('Unsupported image type.'),
        };

        if (! $srcImage) {
            throw new \RuntimeException('Failed to read uploaded image.');
        }

        $origWidth = imagesx($srcImage);
        $origHeight = imagesy($srcImage);

        if ($origWidth > $maxWidth) {
            $targetWidth = max(1, $maxWidth);
            $targetHeight = max(1, (int) round(($origHeight / $origWidth) * $targetWidth));
        } else {
            $targetWidth = max(1, $origWidth);
            $targetHeight = max(1, $origHeight);
        }

        $canvas = imagecreatetruecolor($targetWidth, $targetHeight);

        imagealphablending($canvas, false);
        imagesavealpha($canvas, true);
        $transparent = imagecolorallocatealpha($canvas, 0, 0, 0, 127);
        if ($transparent === false) {
            imagedestroy($srcImage);
            imagedestroy($canvas);

            throw new \RuntimeException('Failed to allocate transparent color.');
        }

        imagefilledrectangle($canvas, 0, 0, $targetWidth, $targetHeight, $transparent);

        imagecopyresampled(
            $canvas,
            $srcImage,
            0,
            0,
            0,
            0,
            $targetWidth,
            $targetHeight,
            $origWidth,
            $origHeight
        );

        ob_start();
        imagewebp($canvas, null, $quality);
        $webpBinary = ob_get_clean();

        imagedestroy($srcImage);
        imagedestroy($canvas);

        if ($webpBinary === false) {
            throw new \RuntimeException('Failed to encode image to WEBP.');
        }

        $filename = Str::uuid().'.webp';
        $relativePath = trim($directory, '/').'/'.$filename;

        Storage::disk('public')->put($relativePath, $webpBinary);

        return '/storage/'.$relativePath;
    }
}
