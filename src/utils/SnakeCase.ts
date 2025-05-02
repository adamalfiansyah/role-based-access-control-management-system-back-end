export default function snakeCase(str: string): string {
  return str.toLocaleLowerCase().replace(/ /g, '_');
}
