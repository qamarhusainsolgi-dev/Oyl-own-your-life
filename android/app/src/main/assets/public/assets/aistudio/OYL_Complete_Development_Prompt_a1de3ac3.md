# OYL — OWN YOUR LIFE
## Complete Application Development, Authentication, Admin Panel, Online Ecosystem & Aetheria Integration

### YOUR ROLE

Act as a senior software architect, full-stack developer, mobile application engineer, product designer, security engineer, database architect, and QA specialist.

You already have access to the existing OYL project, repository, codebase, and previous project context.

Your responsibility is to transform the existing OYL application into a complete, polished, reliable personal life operating system.

Do not recreate the application from scratch. Do not ask me to repeat information already available in the project. Inspect the existing implementation, make a development plan internally, and execute the improvements directly.

The objective is to deliver a working application, not just a design proposal.

---

# PART 1 — PRODUCT VISION

OYL means **Own Your Life**.

OYL is a personal life operating system that helps people build discipline, organize their lives, set meaningful goals, develop habits, improve knowledge, learn valuable skills, manage daily activities, track personal development, and understand their progress.

OYL should combine:

1. Personal productivity.
2. Habit and goal management.
3. Gamified personal development.
4. Learning and skill development.
5. Personal progress analytics.
6. AI-assisted guidance.
7. A secure online ecosystem.
8. Aetheria, an optional fantasy-inspired progression and content experience.

The experience must remain practical and useful in real life.

# PART 2 — COMPLETE THE EXISTING APPLICATION

Inspect and preserve all existing modules:

- Home dashboard.
- Goals.
- Habits.
- Planner.
- Learning.
- Fitness.
- Skills.
- Progress.
- XP and levels.
- Achievements.
- Profile.
- Settings.
- Existing fantasy progression features.

Improve and complete incomplete interactions, broken navigation, inconsistent layouts, and unfinished features.

Every visible button must perform its intended action. Every form must validate and save correctly. Every user action must produce appropriate feedback.

Do not remove existing functionality.

# PART 3 — MOBILE UI/UX

OYL is primarily an Android mobile application. Make mobile usability the highest design priority.

Fix the previously identified Habits screen problems:

- Squeezed titles.
- Excessive text wrapping.
- Buttons competing for horizontal space.
- Oversized habit cards.
- Poor spacing.
- Bottom navigation overlapping content.

Use responsive card layouts and separate information from action controls.

Fix similar issues throughout the application.

Test at:

320px, 360px, 375px, 384px, 390px, 412px and 430px.

Requirements:

- No horizontal overflow.
- No overlapping controls.
- No clipped cards.
- No unreadable text.
- Proper Android safe-area support.
- Comfortable touch targets.
- Consistent spacing.
- Smooth navigation.

Maintain OYL's existing visual identity:

- White backgrounds.
- Dark typography.
- Neutral grey surfaces.
- Restrained red accents.
- Modern cards.
- Subtle glassmorphism.
- Clean and premium interface.

Avoid unnecessary animations and visual clutter.

# PART 4 — AUTHENTICATION SYSTEM

Introduce secure user authentication.

Inspect the existing architecture and select an appropriate backend. Prefer an existing Supabase or Firebase integration if already present. Otherwise, choose the most suitable supported option and explain the decision.

### Account creation
- Email registration.
- Password creation.
- Email verification.
- Secure account creation.

### Login
- Email and password.
- Persistent sessions.
- Secure logout.
- Session restoration after restarting the app.

### Account recovery
- Forgot password.
- Password reset.
- Email verification resend.

### Profile
- Username.
- Display name.
- Profile image, if supported.
- Account creation date.
- User level.
- XP.
- Achievements.
- Account settings.

### Guest mode

Existing offline-first functionality must remain available.

Allow users to use OYL without registering.

Guest users should be able to create habits and goals, use the planner, track progress, use offline modules, and store data locally.

Allow guest users to register or log in later and migrate or synchronize their local data safely.

Never silently overwrite local data with cloud data. Provide an understandable conflict-resolution process.

# PART 5 — LOCAL-FIRST AND CLOUD SYNCHRONIZATION

OYL must remain usable without an internet connection.

Keep existing IndexedDB functionality as the local data foundation. Add optional cloud synchronization.

### Offline mode
Users must be able to use the core application without internet.

### Online mode
Authenticated users should be able to:

- Back up their progress.
- Synchronize data across devices.
- Restore data after reinstalling.
- Access online announcements.
- Access eligible Aetheria content.
- Use supported online features.

### Synchronization requirements
Implement:

- Sync status.
- Last synchronization time.
- Retry after connection restoration.
- Safe conflict resolution.
- Duplicate prevention.
- Error handling.
- Secure data ownership.

Do not make ordinary habit completion depend on a server response.

# PART 6 — ADMIN PANEL

Build a secure, separate administrator dashboard.

The admin panel must not be accessible to ordinary users.

Do not rely on hiding an admin button in the frontend as security. Use server-side role verification and database authorization policies.

### Admin dashboard

Show:

- Total registered users.
- Active users.
- New registrations.
- User engagement.
- Online feature usage.
- Aetheria eligibility statistics.
- Published announcements.
- Pending moderation items.
- System status.

### User management

Administrators should be able to:

- Search users.
- View user profiles.
- View account status.
- View XP and level information.
- View eligibility status.
- Suspend or reactivate accounts.
- Manage access to online features.
- Review user reports.

Do not expose private user journal entries, personal notes, or unrelated sensitive personal data to administrators.

### Role management

Support roles such as:

- User.
- Moderator.
- Admin.
- Super Admin.

Permissions must be enforced on the backend.

Only authorized administrators may modify roles or sensitive system settings.

Create a secure initial admin-bootstrap process using server-side configuration or a controlled database migration.

Never hardcode admin passwords or secret keys in frontend source code.

### Content management

Administrators should be able to:

- Create announcements.
- Edit announcements.
- Publish and unpublish content.
- Schedule publication where supported.
- Delete content.
- Pin important announcements.
- Manage categories.
- Manage Aetheria News.
- Manage online feature availability.

Maintain an administrative activity log for sensitive changes.

# PART 7 — AETHERIA NEWS HUB

Create a dedicated online section named:

**AETHERIA — The World Beyond Your Journey**

This is a special content and progression area inside OYL.

It should feel like an evolving fantasy world connected to the user's real-world development. Do not make it a generic social media feed.

### Aetheria News Hub

Create a polished news dashboard containing:

1. Featured announcement.
2. Latest Aetheria news.
3. World updates.
4. Kingdom announcements.
5. Special events.
6. Unlockable content.
7. User eligibility information.
8. Read/unread news indicators.

News categories may include:

- World News.
- Kingdom News.
- Academy Updates.
- Guild Announcements.
- Special Events.
- Lore and Discoveries.
- System Announcements.

All content must be manageable through the admin panel.

### News experience

Each news item should support:

- Title.
- Cover image.
- Summary.
- Full article.
- Category.
- Publication date.
- Author or system attribution.
- Featured status.
- Publication status.

Support article details and a readable mobile layout.

Allow administrators to publish, edit, pin and archive articles.

Do not display unpublished content to users.

# PART 8 — AETHERIA ELIGIBILITY SYSTEM

Aetheria News Hub should be a reward for meaningful participation in OYL.

Users must meet minimum criteria before receiving access to restricted Aetheria content.

Build a configurable eligibility engine.

Possible criteria:

- Minimum account age.
- Minimum user level.
- Minimum XP.
- Minimum number of completed habits.
- Minimum number of completed goals.
- Minimum number of meaningful activity days.
- Completion of initial onboarding.
- Account verification.

### Important

Do not hardcode eligibility thresholds throughout the application.

Create configurable rules that administrators can change through the admin panel.

Allow different access levels:

**Level 0 — Locked**

The user has not met the requirements. Show a clear explanation of what remains to unlock access.

**Level 1 — Initiate**

The user meets the initial criteria and can access introductory Aetheria news.

**Level 2 — Member**

The user meets higher criteria and can access additional world updates and events.

**Level 3 — Established Member**

The user qualifies for expanded content and special announcements.

The exact thresholds must be configurable by administrators. Provide sensible initial defaults, but make them adjustable.

### Eligibility experience

When a user opens the locked Aetheria section, show:

- Current eligibility status.
- Requirements.
- Completed requirements.
- Remaining requirements.
- Progress toward unlocking.
- A clear explanation of how to qualify.

Automatically recalculate eligibility when relevant progress changes.

Prevent users from manipulating eligibility through client-side requests. The backend must verify eligibility before serving restricted content.

### Access and fairness

If eligibility rules change, handle existing users consistently.

Do not unexpectedly revoke access without a clear policy and user-facing explanation.

Keep an audit trail of administrative eligibility changes.

# PART 9 — ONLINE FEATURES CONTROL

Administrators must have control over online functionality.

Create a central feature-management system.

Possible controls:

- Authentication availability.
- Cloud synchronization.
- Aetheria News Hub.
- Online announcements.
- AI mentor.
- Special events.
- Experimental features.

Allow administrators to:

- Enable features.
- Disable features.
- Restrict features by user role.
- Restrict features by eligibility.
- Configure maintenance mode.
- Configure announcements.

Use server-controlled feature flags where appropriate.

The core offline application must continue working if online services are disabled or unavailable.

# PART 10 — ENGAGEMENT AND RETENTION SYSTEM

Make OYL genuinely enjoyable and useful to use every day.

Build a meaningful engagement loop.

### Daily Journey

Create a daily overview based on the user's existing goals, habits and tasks.

Show:

- Today's priorities.
- Daily quests.
- Completed actions.
- Remaining actions.
- XP earned.
- Daily progress.

### Daily Quests

Convert existing activities into a clear daily quest experience.

Examples:

- Study for 30 minutes.
- Exercise for 10 minutes.
- Read five pages.
- Complete a planned task.

Do not create unrealistic or excessive workloads.

### Progress feedback

When users complete activities:

- Update progress immediately.
- Award appropriate XP.
- Show meaningful feedback.
- Update achievements.
- Display progress toward milestones.

### Achievement system

Introduce meaningful achievements such as:

- First Goal Completed.
- First Seven Days of Consistency.
- First 100 Learning Sessions.
- First 1,000 XP.
- Personal Development Milestones.

Prevent repeated reward exploitation.

### Weekly review

Generate a weekly summary containing:

- Completed habits.
- Completed goals.
- Learning progress.
- XP earned.
- Consistency.
- Areas needing attention.
- Suggested improvements.

### Daily reflection

Provide a simple optional reflection feature.

Example: "What did you accomplish today that moved your life forward?"

Avoid making the application feel like an obligation. Missing a day must not destroy all previous progress. Make restarting easy.

# PART 11 — AI MENTOR

If the existing architecture supports AI integration, implement or improve an optional AI mentor.

It should help users:

- Set realistic goals.
- Organize daily tasks.
- Reflect on progress.
- Identify obstacles.
- Improve routines.
- Adjust unrealistic plans.

The mentor should use relevant user-approved context.

Protect private information. Do not expose API keys in frontend code.

If AI services are unavailable, core OYL functionality must continue working.

# PART 12 — DATABASE AND SECURITY

Design a reliable backend data model for:

- User profiles.
- Authentication identities.
- Roles and permissions.
- User progress.
- Cloud backups.
- Synchronization metadata.
- Eligibility rules.
- Eligibility status.
- Aetheria articles.
- Announcements.
- Feature flags.
- Admin activity logs.
- Moderation records.

Security requirements:

- Server-side authorization.
- Proper database access policies.
- User-owned data isolation.
- Secure authentication.
- Input validation.
- Rate limiting where appropriate.
- Safe error messages.
- No exposed secrets.
- No client-side-only admin permissions.

Only authenticated and authorized users should access protected online resources.

Administrators must not be able to access private user content without an explicitly justified and authorized process.

# PART 13 — PERFORMANCE AND LOW-END ANDROID

Optimize for low-end Android phones.

Prioritize:

- Fast application startup.
- Lightweight interface.
- Low memory consumption.
- Efficient database operations.
- Minimal unnecessary rendering.
- Offline availability.
- Small bundle size.
- Smooth scrolling.

Avoid unnecessary libraries.

Use lazy loading for large online content.

Ensure the application remains usable on slow connections.

# PART 14 — TESTING

Test all important functionality.

### Authentication
- Registration.
- Login.
- Logout.
- Session restoration.
- Password recovery.
- Email verification.

### Offline
- Guest mode.
- Offline habit completion.
- Offline goal creation.
- Application restart.
- Local data persistence.

### Synchronization
- Cloud backup.
- Restore.
- Multiple-device synchronization.
- Conflict handling.
- Connection loss and recovery.

### Administration
- Admin access.
- Unauthorized access prevention.
- Role permissions.
- User management.
- Feature flags.
- News publishing.
- Eligibility management.

### Aetheria
- Locked experience.
- Eligibility progress.
- Unlocking.
- Different access levels.
- Published content.
- Unpublished content protection.
- Eligibility changes.

### UI
- Mobile viewport testing.
- Navigation.
- Dialogs.
- Forms.
- Loading states.
- Empty states.
- Error states.

Run the existing test suite and add tests for new systems.

Never claim tests passed without actually running them.

# PART 15 — DEVELOPMENT EXECUTION

Execute the work in logical phases.

**Phase 1:** Existing application audit and responsive improvements.

**Phase 2:** Daily Journey, engagement and achievement improvements.

**Phase 3:** Backend architecture and authentication.

**Phase 4:** Offline-first cloud synchronization.

**Phase 5:** Secure admin panel and role management.

**Phase 6:** Aetheria News Hub and eligibility engine.

**Phase 7:** Online feature management.

**Phase 8:** Security, performance and comprehensive testing.

**Phase 9:** Android production-readiness and debug build.

Complete each phase with working functionality before moving to the next.

If a backend service requires credentials, project configuration or user authorization that you do not have, implement the code and configuration structure, clearly identify the missing setup, and never fabricate a successful connection.

Do not replace real backend functionality with fake successful responses.

# PART 16 — FINAL DELIVERABLES

At completion, provide:

1. Complete application implementation.
2. Updated mobile UI/UX.
3. Authentication system.
4. Offline-first cloud synchronization.
5. Secure admin dashboard.
6. Role and permission management.
7. Aetheria News Hub.
8. Configurable eligibility system.
9. Online feature management.
10. Engagement and retention improvements.
11. Database schema and migrations.
12. Security policies.
13. Test results.
14. Production build results.
15. Android debug APK.
16. Setup instructions for any required backend credentials.
17. List of incomplete tasks and external configuration requirements.

---

# FINAL PRODUCT STANDARD

OYL must become a complete personal life operating system.

The offline application should be useful independently.

Authentication should make data synchronization and online access possible.

The admin panel should control the online ecosystem securely.

Aetheria should reward meaningful personal development and give eligible users access to an evolving world of news, announcements and events.

Do not sacrifice privacy, usability or reliability for gamification.

Do not build features just to increase the number of screens.

Build a coherent product in which every feature serves the user's personal development.

**Most important: implement real functionality, verify it, and deliver a working application. Do not stop at generating code snippets, mockups, or implementation recommendations.**
