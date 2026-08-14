# HSL Startup Lab refinement checklist

- [x] Rename sidebar branding from Academic OS to Startup Lab and switch 2023 Cohort to 2026 Cohort.
- [x] Replace Milestones destination with a Coming Soon feedback state.
- [x] Remove the Need a hand? card and route Settings to a profile settings page.
- [x] Update the program lead profile to Creator and support changing the community manager in profile settings.
- [x] Sync the Overview date display to the current date and time.
- [x] Make notifications functional for completed tasks and new announcements; remove the date control from the top bar.
- [x] Replace the cohort hero panel with a five-item announcements slideshow.
- [x] Change Overview metrics to Active startups joined, Tasks at hand, Tasks completed, and Tasks in progress.
- [x] Replace Cohort momentum with a Top 5 tasks panel and remove Priority queue, Cohort health, and Program rhythm.
- [x] Remove the Add New Announcement action and add more announcement content.
- [x] Make startup filters functional, add Joined startups / Other startups sections, add more mock startups, and support startup creation.
- [x] Split Tasks into Your startup tasks and Tasks from joined startups, and support task creation from the startup page.
- [x] Verify responsive layout, type checks, production build, and save a final checkpoint.

## Latest refinement
- [x] Make the communication pulse panel useful with actionable resource cards or a visual media gallery.
- [x] Make startup cards open a detail page with startup name, founder, description, stage, and join action.
- [x] Replace startup card health score and growth-style content with accelerator-relevant signals.
- [x] Name the specific owned startup in task groups so founders with multiple startups are not ambiguous.
- [x] Verify interactions, type check, build, and save a checkpoint.

## Coming Soon and branding refinement
- [x] Route Resources to the shared full-page Coming Soon experience.
- [x] Expand Coming Soon to cover the full content page rather than a small corner panel.
- [x] Document the current Startup Lab font and color branding for the user.
- [x] Verify the layout, build, and checkpoint the update.

## Founder and Member role refinement
- [ ] Add a blank role-selection page with Founder and Member buttons before the dashboard.
- [ ] Add role-aware permissions: Founder can create startups and tasks for owned startups; Member can view tasks and join startups.
- [ ] Make announcement carousel transitions smooth and remove portfolio metric comparison copy while keeping graphs.
- [ ] Update sidebar profile to Jefferson / Creators and add functional topbar profile dropdown with settings and logout.
- [ ] Create distinct full-page Coming Soon states for Milestones and Resources with feature explanations.
- [ ] Make Working note rotate daily motivational productivity quotes and keep Communication Pulse static on desktop only.
- [ ] Improve small-screen responsiveness including iPod-sized viewports.
- [ ] Redesign startup cards with founder, team size, and industry; remove growth and card task button.
- [ ] Redesign task UI around Todo, In Progress, and Completed statuses, clearly grouped by startup.
- [ ] Add Founder full-page Create Startup and Create Task flows, including team assignment and deadline calendar.
- [ ] Verify responsive interactions, build, and checkpoint.

## Latest role, branding, and interaction refinement
- [x] Replace the current mark with the supplied rocket logo and move visual assets into local webdev-served files.
- [x] Remove every create-task action from Member dashboards; keep creation only for Founder-owned startups.
- [x] Keep Communication Pulse static/sticky while announcement content scrolls, and hide it on small screens.
- [x] Turn Working Note into rotating daily inspirational/productivity quotes.
- [x] Add Leave startup behavior and ensure Founder ownership determines whether a startup is truly owned.
- [x] Make task progress update correctly; first click moves Todo to In Progress with a clock icon, next click completes it.
- [x] Add a People-specific Coming Soon page explaining HSL members and Founder invites.
- [x] Replace deadline date input with an actual calendar UI.
- [x] Remove dashboard Add task action and make announcement transitions more visually noticeable.
- [x] Change announcement filters to All, Today, This week, and This month.
- [x] Verify Member and Founder flows, responsive behavior, asset loading, build, and checkpoint.

## Re-verification pass
- [x] Confirm no create-task action is rendered anywhere for Member role, including startup details and task views.
- [x] Confirm Communication Pulse uses sticky positioning on desktop and is hidden on small screens.
- [x] Confirm Working Note is daily inspirational content.
- [x] Confirm Todo → In Progress → Completed updates task rows, progress bar, overview metrics, and notifications.
- [x] Confirm People has customized Coming Soon copy about HSL members and Founder invites.
- [x] Confirm deadline field uses the visible calendar UI.
- [x] Confirm dashboard Add task is absent, carousel motion is noticeable, filters are All / Today / This week / This month, and visual assets use local webdev URLs.
- [x] Run build and responsive checks, then save a corrected checkpoint.

## Centralized Create Startup form
- [x] Replace the current startup creation screen with Startup Name, Description, Industry, and Stage fields.
- [x] Add all requested industry options with a custom write-in option for Other.
- [x] Add all requested stage options in a customized selector.
- [x] Add editable cohort month and year controls.
- [x] Insert each Founder-created startup first in Joined startups and mark it owned.
- [x] Reduce the rocket logo footprint while keeping the supplied mark.
- [x] Verify Founder creation, ordering, build, and responsive layout, then checkpoint.

## Simplified form, notifications, and grouped tasks
- [x] Remove cohort month and year controls from the centralized Create Startup form.
- [x] Keep the centralized form limited to startup name, description, industry, and stage with the custom industry option.
- [x] Redesign notifications as a compact categorized panel inspired by the supplied reference, with All, Activity, and Updates tabs and readable notification rows.
- [x] Group task rows under bold startup-name headings, with each startup's tasks displayed beneath it.
- [x] Verify responsive behavior, build, and checkpoint the update.

## Owned and joined task sections
- [x] Show only tasks for owned startups and startups the user has joined.
- [x] Place owned startup task groups first, followed by a clear divider, then joined startup task groups.
- [x] Ensure startup headings remain bold and each task sits under its startup.
- [x] Make the completed-task check mark black for stronger contrast.
- [x] Verify build, responsive layout, and checkpoint.
