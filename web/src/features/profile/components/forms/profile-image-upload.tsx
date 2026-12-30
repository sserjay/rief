"use client";

import { useState } from "react";
import Image from "next/image";
import { ImagePlus, Loader2, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Field, FieldLabel } from "@/components/ui/field";
import { uploadBusinessImage } from "@/lib/cloudinary-upload";
import { toastError, toastSuccess } from "@/lib/toast";
import { getErrorMessage } from "@/lib/api-error";

interface Props {
  label: string;
  description: string;
  imageType: "avatarUrl" | "coverUrl";
  value: string;
  onChange: (url: string) => void;
}

const MAX_FILE_SIZE = 5 * 1024 * 1024;

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];

export default function BusinessImageUpload({
  label,
  description,
  imageType,
  value,
  onChange,
}: Props) {
  const [isUploading, setIsUploading] = useState(false);

  async function handleUpload(file?: File) {
    if (!file) return;

    if (!ALLOWED_TYPES.includes(file.type)) {
      toastError("Please select a JPG, PNG or WebP image");
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      toastError("Image must be smaller than 5MB");
      return;
    }

    try {
      setIsUploading(true);

      const { secure_url } = await uploadBusinessImage(file, imageType);

      onChange(secure_url);
      toastSuccess(`${label} uploaded successfully`);
    } catch (error) {
      toastError("Upload failed", getErrorMessage(error));
    } finally {
      setIsUploading(false);
    }
  }

  return (
    <Field>
      <div className="flex items-center justify-between">
        <FieldLabel>{label}</FieldLabel>

        {value && (
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            disabled={isUploading}
            onClick={() => onChange("")}
            aria-label={`Remove ${label}`}
          >
            <X className="size-4" />
          </Button>
        )}
      </div>

      <label className="group relative flex h-64 w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg border-2 border-dashed bg-muted/30 transition-colors hover:bg-muted/60">
        {value && (
          <Image
            src={value}
            alt={label}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 100vw"
            unoptimized
          />
        )}

        {!value && (
          <div className="flex flex-col items-center gap-2 text-muted-foreground">
            <ImagePlus className="size-7" />
            <span className="text-sm font-medium">Upload image</span>
            <span className="text-xs">{description}</span>
          </div>
        )}

        {isUploading && (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 bg-background/80">
            <Loader2 className="size-7 animate-spin" />
            <span className="text-sm text-muted-foreground">Uploading...</span>
          </div>
        )}

        {!isUploading && value && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/40 text-sm font-medium text-white opacity-0 transition-opacity group-hover:opacity-100">
            Change image
          </div>
        )}

        <Input
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="hidden"
          disabled={isUploading}
          onChange={(e) => {
            handleUpload(e.target.files?.[0]);
            e.target.value = "";
          }}
        />
      </label>

      <p className="text-xs text-muted-foreground">
        JPG, PNG or WebP. Max 5MB.
      </p>
    </Field>
  );
}
