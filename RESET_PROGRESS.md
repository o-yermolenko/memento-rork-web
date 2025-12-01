# Reset Progress

If you're seeing incorrect progress (e.g., 100% complete when it shouldn't be), this is likely due to test data stored in your browser's localStorage from previous sessions.

## To Reset Progress:

1. Open your browser's Developer Tools (F12 or Cmd+Option+I on Mac)
2. Go to the **Console** tab
3. Run this command:

```javascript
localStorage.removeItem('mementa-completed-sections');
location.reload();
```

This will clear all progress data and reload the page, giving you a fresh start.

## Or Reset from Application Tab:

1. Open Developer Tools (F12)
2. Go to **Application** tab
3. Under **Storage** → **Local Storage** → select your site URL
4. Find the key `mementa-completed-sections`
5. Right-click and select **Delete**
6. Refresh the page

Your progress will now be at 0% and you can start tracking progress correctly with the new system.

