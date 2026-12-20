export async function getReactUseStats(signal: AbortSignal) {
  async function load(url: string) {
    try {
      const response = await fetch(url, { signal });
      if (response.ok) return await response.json();
    } catch {
      // The other service can still provide its metric.
    }
  }

  const [npm, github] = await Promise.all([
    load('https://api.npmjs.org/downloads/point/last-week/@siberiacancode/reactuse'),
    load('https://api.github.com/repos/siberiacancode/reactuse')
  ]);

  return {
    ...(Number.isSafeInteger(npm?.downloads) && {
      downloads: npm.downloads as number,
      period: `${npm.start} – ${npm.end}`
    }),
    ...(Number.isSafeInteger(github?.stargazers_count) && {
      stars: github.stargazers_count as number
    })
  };
}
