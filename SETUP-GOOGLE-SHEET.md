# Connect your Google Sheet

You do this once. It takes about ten minutes. After this, students can sign in,
quizzes give a score, and E-workbooks and progress reach you by themselves.

You need the private file **PRIVATE-Apps-Script-with-answers.txt**. Ms. Maria has it.
It is not in this repository, because it contains the answers. **Never upload it to GitHub.**

## 1. Make the Sheet
1. Open **sheets.new**.
2. Name it **Entrepreneurship Student Progress**.

## 2. Add the script
3. Menu: **Extensions → Apps Script**.
4. Delete everything in the editor.
5. Open the private file, copy all of it, and paste it in.
6. Near the top, find `var TEACHER_CODE = 'CHANGE-ME';` and change `CHANGE-ME` to a code only you know. Use a new code, not one from another course.
7. Press **Save**.
8. At the top, choose **setUpTheSheet** and press **Run**.
9. Google asks for permission. Press **Review permissions**, choose your account, then **Advanced → Go to (project name) → Allow**. It is your own script, working on your own Sheet.

## 3. Publish the script
10. **Deploy → New deployment**. Press the gear and choose **Web app**.
11. Execute as: **Me**. Who has access: **Anyone**.
12. Press **Deploy**. Copy the Web app URL. It ends in **/exec**.

## 4. Tell the website
13. In this repository open **docs/config.js**.
14. Paste the link between the quotes after `scriptUrl:`. Commit.

## 5. Check
15. Open **teacher.html** on your site and type your teacher code.
16. **Setup** tab → **Test the connection**. It should say *Working*.
17. **Students** tab → add yourself as a student. Sign in with that code, take one quiz, and look at the **Progress** tab.

| Problem | What to do |
|---|---|
| "That is not the code" | Type the same code you wrote in the script |
| "Change TEACHER_CODE" | The script still says `CHANGE-ME`. Change it, then publish a new version |
| "Could not reach the Sheet" | Access must be **Anyone**, and the link must end in `/exec` |

## When new sessions are added
You get a new private file, because new quizzes need new answers.
Paste it over the old script, type your teacher code again and save. Then:
**Deploy → Manage deployments → pencil → Version: New version → Deploy**.
Do not choose "New deployment", because that makes a different link.

## What is in the Sheet
Students, Progress, Submissions, Links, Workbooks, Scores, Batches and Grades.
Student names, emails and phone numbers stay in your Sheet. They are never in this repository.
