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

## New students register by themselves
1. **Teacher portal → Batches and schedule**: add a batch. Type a name, the first date, the time and the class days. The dates of all 12 sessions fill in.
2. **Students** tab: copy the invite link and send it. Each student types a name, contact number and email address, and gets a code.
3. The student appears under **New registrations**. Choose a batch and press **Accept**. The code works from then on.
4. Press **Send code on WhatsApp** or **Send code by email**.

## Opening the midterm and the final
Both exams are closed until you open them, and each student can take each exam **once**.
1. **Teacher portal → Batches and schedule**: put your students in a batch.
2. In that batch, choose a date and time for *Midterm exam* or *Final exam* (Qatar time), or choose **Open now**. Press **Save**.
3. After the exam, choose **Closed**.

If a student had a real problem and must take it again, open the Sheet, go to the **Scores** tab and delete that student's line for the exam. The student then opens the exam and presses **Ms. Maria said I can take it again**. If you do not delete the line, the Sheet refuses the second try.

## When new sessions are added
You get a new private file, because new quizzes need new answers.
Paste it over the old script, type your teacher code again and save. Then:
**Deploy → Manage deployments → pencil → Version: New version → Deploy**.
Do not choose "New deployment", because that makes a different link.

## What is in the Sheet
Students, Progress, Submissions, Links, Workbooks, Scores, Batches, Grades and Registrations (students waiting for you).
Student names, emails and phone numbers stay in your Sheet. They are never in this repository.
