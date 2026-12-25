-- Set bucket public
UPDATE storage.buckets SET public = true WHERE id = 'product-images';

-- Allow public SELECT (read files)
CREATE POLICY "product_images_public_read"
ON storage.objects FOR SELECT
USING (bucket_id = 'product-images');

-- Allow public INSERT (upload files)
CREATE POLICY "product_images_public_insert"
ON storage.objects FOR INSERT
WITH CHECK (bucket_id = 'product-images');

-- Allow public UPDATE (replace files)
CREATE POLICY "product_images_public_update"
ON storage.objects FOR UPDATE
USING (bucket_id = 'product-images');

-- Allow public DELETE (remove files)
CREATE POLICY "product_images_public_delete"
ON storage.objects FOR DELETE
USING (bucket_id = 'product-images');
