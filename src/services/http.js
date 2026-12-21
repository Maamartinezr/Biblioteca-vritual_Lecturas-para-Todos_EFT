export async function request(url, options, message) {
  try {
    const response = await fetch(url, options);
    if (!response.ok) throw new Error('HTTP');
    const result = await response.json();
    if (result.errors?.length) throw new Error('GraphQL');
    return result;
  } catch {
    throw new Error(message);
  }
}
