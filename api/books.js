export default async function handler(req, res) {
  const REST_API_KEY = process.env.REST_API_KEY;

  if (!REST_API_KEY) {
    return res.status(500).json({ error: 'REST_API_KEY is not configured' });
  }

  const searchParams = new URLSearchParams(req.query);

  try {
    const response = await fetch(`https://dapi.kakao.com/v3/search/book?${searchParams.toString()}`, {
      method: 'GET',
      headers: {
        Authorization: `KakaoAK ${REST_API_KEY}`,
      },
    });

    const data = await response.json();

    return res.status(response.status).json(data);
  } catch (error) {
    return res.status(500).json({ error: 'Failed to fetch from Kakao Book API' });
  }
}
