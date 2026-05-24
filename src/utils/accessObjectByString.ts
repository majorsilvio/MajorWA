export default function accessObjectByString(obj: any, path: string | undefined): any {
  if (!obj || !path) return obj;
  return path.split('.').reduce((acc, part) => (acc ? acc[part] : undefined), obj);
}
