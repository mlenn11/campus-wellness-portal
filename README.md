# Mind Bloom – Campus Wellness & Mental Health Support Portal

> *A calmer campus starts within you.*

Mind Bloom is a website made for UiTM students. You can check in on how you feel, try a calming exercise, read some tips or quotes, and find out where to get real help when you need it.

We built it as a group assignment (Group 2, 4A) for our JavaScript / web technologies class at UiTM.

🔗 **Live site:** https://campus-wellness-portal.vercel.app <!-- change this to your real Vercel link -->


---

## What's inside

**🏠 Home** (`main.html`)
The landing page. It has two places to get help:
- **Talian HEAL 15555**, the Ministry of Health (KKM) mental health helpline. It is free and open every day from 8 AM to midnight.
- A link to book a session with **UiTM's Psychology & Counselling Centre**.

**😊 Mood Tracker** (`mood.html`)
- Pick a date and a mood (Happy, Sad, Neutral, Anxious, Excited or Stress)
- Set your stress level on a 0–10 slider and write down your thoughts
- Get a motivation tip and a GIF that match your mood
- See all your entries in a mood history table
- Print the table as a PDF report, or clear it

**💬 Quotes** (`quotes.html`)
Choose your mood to get a quote. Press **New Quote** if you want another one.

**💡 Tips** (`tips.html`)
Six simple wellness tips for campus life: mindful breathing, staying active, eating a balanced diet, sleep, connecting with others and taking short breaks.

**🧘 Exercise** (`exercise.html`)
Calming exercises you can filter by type: Breathing, Mindfulness, Grounding or Gentle Movement.

**ℹ️ About Us** (`about_us.html`)
What Mind Bloom is, plus a step-by-step guide to using the website.

**🎨 Change Theme**
A button in the navbar switches the colour theme. The site remembers your choice the next time you visit.

---

## Built with

- HTML, CSS and JavaScript (no framework)
- [Bootstrap 5.2.3](https://getbootstrap.com/) for the layout and navbar
- `localStorage` to save the theme you picked
- Hosted on [Vercel](https://vercel.com)

## Project structure

```
├── main.html          # home page
├── mood.html          # mood tracker
├── quotes.html        # motivational quotes
├── tips.html          # wellness tips
├── exercise.html      # calming exercises
├── about_us.html      # about + how to use
├── style.css          # all styling + themes
├── script.js          # mood tracker, quotes, exercises, theme switcher
├── Bootstrap.js       # navbar, tooltip and popover helpers
├── gif/               # mood GIFs (happy, sad, neutral, anxious, excited, stress)
├── *.jpg / *.png      # images and logos
└── vercel.json        # makes main.html the home page on Vercel
```

## Run it yourself

You don't need to install anything. Clone the repo and open `main.html` in your browser:

```bash
git clone https://github.com/mlenn11/campus-wellness-portal.git
```

---

💚 If you're going through a hard time, you don't have to deal with it alone. Call **Talian HEAL 15555** or reach out to your campus counsellor.
