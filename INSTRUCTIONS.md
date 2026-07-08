# Beginner's Guide: How to Customize & Publish Your CV Webpage

This document is designed to guide you step-by-step to customize your CV and get it online on GitHub Pages without needing any coding skills.

---

## Part 1: Organized Folder Structure

To keep your project files simple and easy to understand, the files are organized into separate folders:

*   📁 **`css`**: Contains `style.css` (which controls the clean, light-theme colors and layouts).
*   📁 **`js`**: Contains `app.js` and `projects-data.js` (which run the interactive website features).
*   📁 **`documents`**: Contains all your PDF files for projects, transcript, and extracurriculars:
    *   `FN201-KASET-Analysis.pdf` (Financial Analysis Project)
    *   `OM201final.pdf` (Operations Management Project)
    *   `109 Final Project.pdf` (Marketing & Product Development Project)
    *   `FN312-Analysis.pdf` (Weekend Effect Study)
    *   `Bonus Suki Paper.pdf` (TBSCC Extracurricular details)
    *   `Sophomore_Transcript.pdf` (Transcript details)
*   📄 **`index.html`**: The main page file that links everything together.
*   📄 **`Resume_Suphakit Chalatthanyakit.pdf`**: Your main resume file for download.

---

## Part 2: How to View the Webpage Locally

1. Open the folder **`d:\Bidlens Internship\cv webpage by antigrvity`** on your computer.
2. Locate the main webpage file named **`index.html`**.
3. **Double-click** it to open it in your default web browser (Chrome, Edge, Firefox, etc.).
4. The page will load immediately! You can click on the academic projects, the TBSCC activities, or the education timeline item, and they will pop up a window displaying the respective detailed PDFs.

---

## Part 3: How to Edit Project Texts

If you want to edit the titles, tags, or bullet descriptions of your projects:
1. Open the folder **`js`**.
2. Right-click on **`projects-data.js`** $\rightarrow$ **Open with** $\rightarrow$ **Notepad**.
3. Locate the text you want to change (for example, `"title": "Financial Analysis Project"`).
4. Change the text inside the double quotes `""`. 
   > ⚠️ **Important**: Do not delete the quotes `""`, commas `,`, or square brackets `[]`—this keeps the file working correctly.
5. Save the file (**Ctrl + S**) and refresh your web browser to see the changes!

---

## Part 4: How to Publish Online (GitHub Pages)

To make your website public so anyone can access it via a link:

1. **Create a GitHub Account**:
   - Go to [github.com](https://github.com/) and sign up for a free account.

2. **Create a Repository (Repo)**:
   - Once logged in, click the **"+"** icon in the top right corner and choose **"New repository"**.
   - **Repository name**: Type `portfolio` (or any name you like).
   - **Public/Private**: Select **Public** (required for free GitHub Pages).
   - Click **"Create repository"** at the bottom.

3. **Upload Your Files**:
   - On the setup screen, click the link that says **"uploading an existing file"** (near the top).
   - Open your local folder `d:\Bidlens Internship\cv webpage by antigrvity` in File Explorer.
   - Drag and drop the following files and folders into the box on the GitHub website:
     - `index.html`
     - `Resume_Suphakit Chalatthanyakit.pdf`
     - The **`css`** folder (drag the whole folder to upload its contents).
     - The **`js`** folder (drag the whole folder to upload its contents).
     - The **`documents`** folder (drag the whole folder to upload its contents).
   - Wait for the files to load, scroll down, and click the green **"Commit changes"** button.

4. **Turn on GitHub Pages**:
   - In your repository page, click the ⚙️ **"Settings"** tab at the top.
   - In the left sidebar, click **"Pages"** (under Code and automation).
   - Under **Build and deployment -> Branch**:
     - Change the dropdown from "None" to **"main"** (or **"master"**).
     - Keep `/ (root)` selected next to it.
     - Click **"Save"**.

5. **Access Your Live Website**:
   - Wait about 1 to 2 minutes.
   - Refresh the page, and at the top of the Pages settings, you will see a notice: **"Your site is live at: https://username.github.io/repository-name/"**
   - Click the link to view your public, permanent portfolio online!
