# Contact form

The React contact form sends submissions to Formspree. The project currently uses:

`https://formspree.io/f/mojynzlp`

If that endpoint belongs to your Formspree account and is connected to `md@sagarmiah.com`, it will work immediately.

To use a different Formspree form:

1. Create a form at Formspree and verify the destination email.
2. Copy the endpoint, e.g. `https://formspree.io/f/abcdwxyz`.
3. Create a `.env` file in the project root.
4. Add `REACT_APP_FORMSPREE_ENDPOINT=https://formspree.io/f/abcdwxyz`.
5. Restart `npm start`.

No secret key is stored in the frontend.
