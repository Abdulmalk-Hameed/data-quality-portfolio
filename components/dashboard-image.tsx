'use client';

import { useState } from 'react';
import Image from 'next/image';
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from '@/components/ui/dialog';

export function DashboardImage({
  stage,
  src,
  alt,
}: {
  stage: string;
  src: string;
  alt: string;
}) {
  const [failed, setFailed] = useState(false);
  const dimensions = src.endsWith('after.png')
    ? { width: 1896, height: 1048 }
    : { width: 1897, height: 1054 };
  return (
    <figure className="dashboard-figure">
      <Dialog>
        <div className="figure-toolbar">
          <span>Power BI / {stage}</span>
          <DialogTrigger className="image-action">
            Expand dashboard <span aria-hidden="true">↗</span>
          </DialogTrigger>
        </div>
        {failed ? (
          <p className="image-fallback">
            The dashboard image could not load.{' '}
            <a href={src}>Open the original image</a>.
          </p>
        ) : (
          <DialogTrigger
            className="dashboard-trigger"
            aria-label={`Expand ${stage} dashboard`}
          >
            <Image
              src={src}
              alt={alt}
              {...dimensions}
              unoptimized
              loading="lazy"
              decoding="async"
              onError={() => setFailed(true)}
            />
          </DialogTrigger>
        )}
        <DialogContent className="dashboard-dialog">
          <DialogTitle>{stage}</DialogTitle>
          <DialogDescription>
            Scroll to inspect the dashboard. Open the original image for
            full-resolution detail.
          </DialogDescription>
          <div className="dashboard-scroll">
            <Image src={src} alt={alt} {...dimensions} unoptimized />
          </div>
          <a
            className="original-image"
            href={src}
            target="_blank"
            rel="noreferrer"
          >
            Open full-resolution image ↗
          </a>
        </DialogContent>
      </Dialog>
      <figcaption>
        {stage} dashboard. Select the image to inspect the report.
      </figcaption>
    </figure>
  );
}
