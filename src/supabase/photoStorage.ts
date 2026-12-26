import { supabase } from './client'

const BUCKET = 'wishlist-media'
const MAX_SIDE = 1600

const compress = async (file: File) => {
  const image = await createImageBitmap(file)
  const scale = Math.min(1, MAX_SIDE / Math.max(image.width, image.height))
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(image.width * scale)
  canvas.height = Math.round(image.height * scale)
  canvas.getContext('2d')!.drawImage(image, 0, 0, canvas.width, canvas.height)
  return new Promise<Blob>((resolve, reject) =>
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error('No se pudo leer la imagen'))), 'image/webp', 0.85))
}

export const uploadPhoto = async (file: File) => {
  const photo = await compress(file)
  // Safari puede entregar PNG aunque se pida WebP, por eso se usa el tipo real.
  const path = `${crypto.randomUUID()}.${photo.type.split('/')[1]}`
  const { error } = await supabase.storage.from(BUCKET).upload(path, photo, { contentType: photo.type, cacheControl: '31536000' })
  if (error) throw error
  return supabase.storage.from(BUCKET).getPublicUrl(path).data.publicUrl
}

/** Borra los archivos propios que ya nadie usa. Las fotos enlazadas desde tiendas se ignoran. */
export const removePhotos = async (urls: string[]) => {
  const base = supabase.storage.from(BUCKET).getPublicUrl('').data.publicUrl
  const paths = urls.filter((url) => url.startsWith(base)).map((url) => url.slice(base.length).replace(/^\//, ''))
  if (paths.length > 0) await supabase.storage.from(BUCKET).remove(paths)
}
