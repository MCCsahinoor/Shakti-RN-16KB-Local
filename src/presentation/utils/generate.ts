export function generatePlaceholderName(name: string) {
  if (name) {
    let splitUsername = name.split(' '),
      firstLetter = splitUsername[0]?.charAt(0) ?? '',
      secondLetter = splitUsername[splitUsername.length - 1]?.charAt(0) ?? '';
    return `${firstLetter}${secondLetter}`;
  }
}
