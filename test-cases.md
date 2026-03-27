## [TC-US001-001] Verify adding a new valid keyword
**Preconditions:** User is logged in and on the Keyword Management page.

**Steps:**
1. Enter a unique valid keyword (e.g., 'Technology Trends') into the keyword input field.
2. Click the 'Add Keyword' button.

**Expected Result:** The new keyword 'Technology Trends' appears in the list of existing keywords. A success message is displayed.

---

## [TC-US001-002] Verify adding an empty keyword
**Preconditions:** User is logged in and on the Keyword Management page.

**Steps:**
1. Leave the keyword input field empty.
2. Click the 'Add Keyword' button.

**Expected Result:** An error message indicating that the keyword cannot be empty is displayed. The keyword list remains unchanged.

---

## [TC-US001-003] Verify adding a duplicate keyword (case-insensitive)
**Preconditions:** User is logged in and on the Keyword Management page. Keyword 'technology' already exists.

**Steps:**
1. Enter 'Technology' (or 'TECHNOLOGY') into the keyword input field.
2. Click the 'Add Keyword' button.

**Expected Result:** An error message indicating that the keyword already exists is displayed. The keyword list remains unchanged.

---

## [TC-US001-004] Verify viewing list of keywords when empty
**Preconditions:** User is logged in and on the Keyword Management page. No keywords are configured.

**Steps:**
1. Navigate to the Keyword Management page.

**Expected Result:** The keyword list section is empty or displays a message like 'No keywords configured'.

---

## [TC-US001-005] Verify viewing list of keywords when populated
**Preconditions:** User is logged in and on the Keyword Management page. At least two keywords (e.g., 'AI', 'Blockchain') are configured.

**Steps:**
1. Navigate to the Keyword Management page.

**Expected Result:** The list displays 'AI' and 'Blockchain' (and any other configured keywords) correctly.

---

## [TC-US001-006] Verify updating an existing keyword
**Preconditions:** User is logged in and on the Keyword Management page. Keyword 'Tech' exists.

**Steps:**
1. Click the 'Edit' icon/button next to 'Tech'.
2. Change the keyword to 'Technology News'.
3. Click the 'Save' or 'Update' button.

**Expected Result:** The keyword 'Tech' is updated to 'Technology News' in the list. A success message is displayed.

---

## [TC-US001-007] Verify updating a keyword to an empty value
**Preconditions:** User is logged in and on the Keyword Management page. Keyword 'Science' exists.

**Steps:**
1. Click the 'Edit' icon/button next to 'Science'.
2. Delete the existing text, leaving the field empty.
3. Click the 'Save' or 'Update' button.

**Expected Result:** An error message indicating that the keyword cannot be empty is displayed. The keyword 'Science' remains unchanged.

---

## [TC-US001-008] Verify deleting an existing keyword
**Preconditions:** User is logged in and on the Keyword Management page. Keyword 'Sports' exists.

**Steps:**
1. Click the 'Delete' icon/button next to 'Sports'.
2. Confirm the deletion if a confirmation dialog appears.

**Expected Result:** The keyword 'Sports' is removed from the list of existing keywords. A success message is displayed.

---

## [TC-US001-009] Verify keyword persistence after adding
**Preconditions:** User is logged in and on the Keyword Management page. No keywords are configured.

**Steps:**
1. Add a new keyword 'Finance'.
2. Log out and then log back in (or refresh the application/page).

**Expected Result:** The keyword 'Finance' is still present in the list of existing keywords.

---

## [TC-US001-010] Verify keyword persistence after updating
**Preconditions:** User is logged in and on the Keyword Management page. Keyword 'Finance' exists.

**Steps:**
1. Update 'Finance' to 'Financial News'.
2. Log out and then log back in (or refresh the application/page).

**Expected Result:** The keyword 'Financial News' is still present, replacing the original 'Finance'.

---

## [TC-US001-011] Verify keyword persistence after deleting
**Preconditions:** User is logged in and on the Keyword Management page. Keyword 'Technology' exists.

**Steps:**
1. Delete the keyword 'Technology'.
2. Log out and then log back in (or refresh the application/page).

**Expected Result:** The keyword 'Technology' is no longer present in the list of existing keywords.

---

## [TC-US002-001] Verify adding a new valid news source URL
**Preconditions:** User is logged in and on the News Source Management page.

**Steps:**
1. Enter a unique valid URL (e.g., 'https://www.example.com/news') into the URL input field.
2. Click the 'Add Source' button.

**Expected Result:** The new URL 'https://www.example.com/news' appears in the list of configured news sources. A success message is displayed.

---

## [TC-US002-002] Verify adding an empty news source URL
**Preconditions:** User is logged in and on the News Source Management page.

**Steps:**
1. Leave the URL input field empty.
2. Click the 'Add Source' button.

**Expected Result:** An error message indicating that the URL cannot be empty is displayed. The news source list remains unchanged.

---

## [TC-US002-003] Verify adding an invalid news source URL format
**Preconditions:** User is logged in and on the News Source Management page.

**Steps:**
1. Enter an invalid URL (e.g., 'not-a-url', 'http://invalid', 'www.badurl') into the URL input field.
2. Click the 'Add Source' button.

**Expected Result:** An error message indicating an invalid URL format is displayed. The news source list remains unchanged.

---

## [TC-US002-004] Verify adding a duplicate news source URL
**Preconditions:** User is logged in and on the News Source Management page. URL 'https://www.cnn.com' already exists.

**Steps:**
1. Enter 'https://www.cnn.com' into the URL input field.
2. Click the 'Add Source' button.

**Expected Result:** An error message indicating that the news source already exists is displayed. The news source list remains unchanged.

---

## [TC-US002-005] Verify viewing list of news sources when empty
**Preconditions:** User is logged in and on the News Source Management page. No news sources are configured.

**Steps:**
1. Navigate to the News Source Management page.

**Expected Result:** The news source list section is empty or displays a message like 'No news sources configured'.

---

## [TC-US002-006] Verify viewing list of news sources when populated
**Preconditions:** User is logged in and on the News Source Management page. At least two news sources (e.g., 'https://www.bbc.com/news', 'https://www.reuters.com') are configured.

**Steps:**
1. Navigate to the News Source Management page.

**Expected Result:** The list displays 'https://www.bbc.com/news' and 'https://www.reuters.com' (and any other configured sources) correctly.

---

## [TC-US002-007] Verify updating an existing news source URL with a valid URL
**Preconditions:** User is logged in and on the News Source Management page. URL 'https://www.oldnews.com' exists.

**Steps:**
1. Click the 'Edit' icon/button next to 'https://www.oldnews.com'.
2. Change the URL to 'https://www.newsite.com/latest'.
3. Click the 'Save' or 'Update' button.

**Expected Result:** The URL 'https://www.oldnews.com' is updated to 'https://www.newsite.com/latest' in the list. A success message is displayed.

---

## [TC-US002-008] Verify updating an existing news source URL with an invalid format
**Preconditions:** User is logged in and on the News Source Management page. URL 'https://www.valid.com' exists.

**Steps:**
1. Click the 'Edit' icon/button next to 'https://www.valid.com'.
2. Change the URL to 'invalid_url_format'.
3. Click the 'Save' or 'Update' button.

**Expected Result:** An error message indicating an invalid URL format is displayed. The original URL 'https://www.valid.com' remains unchanged.

---

## [TC-US002-009] Verify deleting an existing news source URL
**Preconditions:** User is logged in and on the News Source Management page. URL 'https://www.theguardian.com' exists.

**Steps:**
1. Click the 'Delete' icon/button next to 'https://www.theguardian.com'.
2. Confirm the deletion if a confirmation dialog appears.

**Expected Result:** The URL 'https://www.theguardian.com' is removed from the list. A success message is displayed.

---

## [TC-US002-010] Verify news source persistence after adding
**Preconditions:** User is logged in and on the News Source Management page. No news sources are configured.

**Steps:**
1. Add a new news source 'https://www.newsite.org'.
2. Log out and then log back in (or refresh the application/page).

**Expected Result:** The news source 'https://www.newsite.org' is still present in the list of configured sources.

---

## [TC-US002-011] Verify news source persistence after updating
**Preconditions:** User is logged in and on the News Source Management page. URL 'https://www.example.com' exists.

**Steps:**
1. Update 'https://www.example.com' to 'https://www.example.org'.
2. Log out and then log back in (or refresh the application/page).

**Expected Result:** The news source 'https://www.example.org' is still present, replacing the original.

---

## [TC-US002-012] Verify news source persistence after deleting
**Preconditions:** User is logged in and on the News Source Management page. URL 'https://www.deleted.com' exists.

**Steps:**
1. Delete the news source 'https://www.deleted.com'.
2. Log out and then log back in (or refresh the application/page).

**Expected Result:** The news source 'https://www.deleted.com' is no longer present in the list.

---

## [TC-US003-001] Verify viewing a list of all articles (empty state)
**Preconditions:** User is logged in and on the 'All Articles' view. No articles have been scraped yet.

**Steps:**
1. Navigate to the 'All Articles' section.

**Expected Result:** The article list is empty or displays a message like 'No articles found yet'.

---

## [TC-US003-002] Verify viewing a list of all articles (populated state)
**Preconditions:** User is logged in and on the 'All Articles' view. Several articles from different sources have been scraped.

**Steps:**
1. Navigate to the 'All Articles' section.

**Expected Result:** A list of articles is displayed. Each article shows a title, a URL, the source name/URL, and a brief snippet/summary (if available).

---

## [TC-US003-003] Verify articles are displayed in reverse chronological order
**Preconditions:** User is logged in and on the 'All Articles' view. Multiple articles from different dates/times have been scraped.

**Steps:**
1. Navigate to the 'All Articles' section.

**Expected Result:** The articles are ordered from newest to oldest based on their publication/scrape date/time.

---

## [TC-US003-004] Verify clicking on an article opens the original source
**Preconditions:** User is logged in and on the 'All Articles' view. At least one article with a valid URL is displayed.

**Steps:**
1. Click on the title or 'Read More' link of an article in the list.

**Expected Result:** The original news article is opened in a new browser tab/window using its URL.

---

## [TC-US004-001] Verify viewing daily news summaries (empty state)
**Preconditions:** User is logged in and on the 'Daily Curated News' view. No relevant articles have been found for keywords.

**Steps:**
1. Navigate to the 'Daily Curated News' section.

**Expected Result:** The daily summary list is empty or displays a message like 'No curated news summaries available yet'.

---

## [TC-US004-002] Verify viewing daily news summaries (populated state)
**Preconditions:** User is logged in and on the 'Daily Curated News' view. Relevant articles for configured keywords have been found and processed for multiple days.

**Steps:**
1. Navigate to the 'Daily Curated News' section.

**Expected Result:** A list of daily news summaries is displayed, grouped by date (e.g., 'Today', 'Yesterday', 'Date YYYY-MM-DD').

---

## [TC-US004-003] Verify articles within a summary are grouped by date and filtered by keywords
**Preconditions:** User is logged in and on the 'Daily Curated News' view. Keywords (e.g., 'AI') are configured. Articles containing 'AI' and non-'AI' articles were scraped on the same day.

**Steps:**
1. Navigate to the 'Daily Curated News' section.
2. Examine a daily summary.

**Expected Result:** Only articles relevant to the configured keywords are present within each daily summary. Articles not matching keywords are excluded.

---

## [TC-US004-004] Verify clicking on an article within a summary opens the original source
**Preconditions:** User is logged in and on the 'Daily Curated News' view. At least one article with a valid URL is displayed within a daily summary.

**Steps:**
1. Click on the title or 'Read More' link of an article inside a daily summary.

**Expected Result:** The original news article is opened in a new browser tab/window using its URL.

---

## [TC-US005-001] Verify system performs scans at a predefined interval (e.g., daily)
**Preconditions:** The system is configured for daily scans. One news source and one keyword are configured. It's the scheduled scan time.

**Steps:**
1. Observe system logs or database entries at the scheduled time.

**Expected Result:** The system initiates a scan, as indicated by logs, and new articles (if found) are stored in the database.

---

## [TC-US005-002] Verify system visits each configured news source during a scan
**Preconditions:** Two distinct news sources (e.g., example.com, testnews.org) and at least one keyword are configured. A scan is triggered (manual or scheduled).

**Steps:**
1. Trigger a scan.
2. Review system logs or network traffic during the scan.

**Expected Result:** Logs indicate that the scraper attempted to access both example.com and testnews.org. Articles from both sources are processed.

---

## [TC-US005-003] Verify system extracts article titles, URLs, and snippets
**Preconditions:** A news source with articles containing title, URL, and snippet is configured. A keyword matching one of these articles is configured. A scan is triggered.

**Steps:**
1. Trigger a scan.
2. Check the 'All Articles' view or the database.

**Expected Result:** The extracted article (matching the keyword) is stored and displayed with its title, URL, and a brief snippet/summary.

---

## [TC-US005-004] Verify system filters articles based on configured keywords (case-insensitive - positive match)
**Preconditions:** News source contains articles with titles like 'AI breakthrough' and 'New technology'. Keyword 'ai' is configured. A scan is triggered.

**Steps:**
1. Trigger a scan.
2. Check 'Daily Curated News' view and 'All Articles' view.

**Expected Result:** The article 'AI breakthrough' is stored and appears in 'Daily Curated News'. The article 'New technology' is stored in 'All Articles' but not in 'Daily Curated News'.

---

## [TC-US005-005] Verify system filters articles based on configured keywords (case-insensitive - negative match)
**Preconditions:** News source contains articles with titles like 'Sports news' and 'Local events'. Keyword 'technology' is configured. A scan is triggered.

**Steps:**
1. Trigger a scan.
2. Check 'Daily Curated News' view.

**Expected Result:** Neither 'Sports news' nor 'Local events' articles are displayed in the 'Daily Curated News' view (unless they contain the keyword 'technology' implicitly, which is not the test's intent).

---

## [TC-US005-006] Verify relevant articles are stored in the database
**Preconditions:** News source and keyword are configured. An article matching the keyword is expected to be found. A scan is triggered.

**Steps:**
1. Trigger a scan.
2. Verify the article appears in 'All Articles' and 'Daily Curated News'.
3. Inspect the database directly.

**Expected Result:** The relevant article's data (title, URL, source, snippet) is present in the application's database.

---

## [TC-US005-007] Verify duplicate articles (same URL) are not stored multiple times
**Preconditions:** A news source contains an article with a specific URL. A keyword matching this article is configured.

**Steps:**
1. Trigger a scan, ensuring the article is found and stored.
2. Trigger another scan (manual or wait for next scheduled scan) for the same source, assuming the article is still present on the source.
3. Check 'All Articles' view and database.

**Expected Result:** The article is stored only once in the database and appears only once in the 'All Articles' view, regardless of how many times it was re-scanned.

---

## [TC-US006-001] Verify user can set scan frequency to 'Daily'
**Preconditions:** User is logged in and on the Schedule Configuration page.

**Steps:**
1. Select 'Daily' from the scan frequency options.
2. Set a specific time (e.g., 10:00 AM).
3. Save the configuration.

**Expected Result:** The configuration is saved successfully. The system should plan the next scan for 10:00 AM the next day (or the current day if the time hasn't passed).

---

## [TC-US006-002] Verify user can set scan frequency to 'Every X Hours'
**Preconditions:** User is logged in and on the Schedule Configuration page.

**Steps:**
1. Select 'Every X Hours' (or similar option for interval scans).
2. Enter a valid number for X (e.g., '4' for every 4 hours).
3. Save the configuration.

**Expected Result:** The configuration is saved successfully. The system should plan the next scan for 4 hours from the save time, and subsequent scans every 4 hours.

---

## [TC-US006-003] Verify system adheres to configured daily scan time
**Preconditions:** User has set scan frequency to 'Daily' at a specific time (e.g., 08:00 AM). News sources and keywords are configured.

**Steps:**
1. Set the system clock or environment to just before 08:00 AM.
2. Observe system logs and articles found around 08:00 AM.

**Expected Result:** A scan is initiated and completed at approximately 08:00 AM. Relevant articles are processed and stored around this time.

---

## [TC-US006-004] Verify system adheres to configured 'Every X Hours' scan frequency
**Preconditions:** User has set scan frequency to 'Every 2 Hours'. News sources and keywords are configured.

**Steps:**
1. Observe system logs for scan initiation times over a 6-hour period.

**Expected Result:** Scans are initiated consistently every 2 hours (e.g., 09:00, 11:00, 13:00). Relevant articles are processed during each scan.

---

## [TC-US007-001] Verify user can click a button to initiate a manual scan
**Preconditions:** User is logged in and on a page with a 'Trigger Scan' or 'Scan Now' button. News sources and keywords are configured.

**Steps:**
1. Click the 'Trigger Scan' button.

**Expected Result:** The button's state changes (e.g., becomes disabled, displays 'Scanning...') and a scan process begins immediately. A progress indicator or confirmation message (e.g., 'Scan initiated successfully') is displayed.

---

## [TC-US007-002] Verify system immediately performs a scan upon manual trigger
**Preconditions:** User is logged in. News sources and keywords are configured. There are new articles available on the configured sources that match keywords.

**Steps:**
1. Click the 'Trigger Scan' button.
2. Monitor the 'All Articles' and 'Daily Curated News' views.

**Expected Result:** New articles found during the manual scan are promptly displayed in the respective article views. System logs confirm an immediate scan initiation.

---

## [TC-US007-003] Verify progress indicator/confirmation message for manual scan
**Preconditions:** User is logged in and on a page with a 'Trigger Scan' button.

**Steps:**
1. Click the 'Trigger Scan' button.

**Expected Result:** During the scan, a visual indicator (e.g., spinner, progress bar) or textual message (e.g., 'Scan in progress...') is shown. Upon completion, a confirmation message (e.g., 'Scan complete, X articles found') is displayed.