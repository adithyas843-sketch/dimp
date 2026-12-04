# Dimple's Birthday Surprise — Streamlit package

## Deploy on Streamlit Community Cloud
1. Extract this ZIP.
2. Upload `app.py`, `requirements.txt`, and the `website/` folder to a GitHub repository.
3. Go to https://share.streamlit.io/ and choose **New app**.
4. Select the repository, branch, and `app.py`, then deploy.
5. Open the generated Streamlit URL on the phone.

All local website assets (photos, audio, video, font, and memory captions) are embedded by the app, so the site does not depend on Cloudflare Pages.

## Local test
```bash
pip install -r requirements.txt
streamlit run app.py
```

The website is displayed inside a Streamlit embedded frame. Mobile browsers still require the visitor to tap before audio can play.
