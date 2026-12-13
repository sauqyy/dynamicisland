export interface Release {
  version: string
  title: string
  items: string[]
}

/** Newest first. Add an entry here when you bump the version; it shows once in the island after the update installs. */
export const CHANGELOG: Release[] = [
  {
    version: '0.9.7',
    title: 'Lyrics that step aside',
    items: [
      'Point at the desktop lyrics and the card fades away, so you can click what is behind it. Its title strip stays for moving and closing it.',
      'Removed the square that showed behind the lyrics card.',
    ],
  },
  {
    version: '0.9.6',
    title: 'Lyrics on your desktop',
    items: [
      'A small card with five lines of the song can float on your desktop. Turn it on from Now Playing or from Settings > Pill, and drag it anywhere.',
      'The island opens more smoothly, and dragging it takes less work.',
    ],
  },
  {
    version: '0.9.5',
    title: 'Lyrics while you focus',
    items: [
      'New option in Settings > Pill: Lyrics during Pomodoro. While a focus session or a break runs, the island shows the lyric line next to the phase and the time left.',
    ],
  },
  {
    version: '0.9.4',
    title: 'Focus you can see',
    items: [
      'The island flashes in the phase colour when a focus session or a break begins, with a flame for focus and a moon for breaks.',
      'In lyrics mode, hovering the island shows the cover and the lines around the one being sung.',
      'The profile header is simpler, with a smaller picture.',
      'Opening Settings from the gear now closes the island.',
    ],
  },
  {
    version: '0.9.3',
    title: 'Lighter and quieter',
    items: [
      'Your profile and your friends’ profiles get a banner at the top, with their details grouped below.',
      'The island is a little taller when it rests and when it peeks.',
      'The island uses much less power while music plays, and copying a picture no longer keeps it busy.',
      'Speech recognition no longer shows a download every time the app starts once it is on your computer.',
    ],
  },
  {
    version: '0.9.2',
    title: 'Empty pages that show the way',
    items: [
      'Now Playing, Deadlines and Clipboard show faded placeholders when they are empty, so you can see what will appear there.',
      'Weather opens on your own city straight away. Tap the city at the top to change it.',
    ],
  },
  {
    version: '0.9.1',
    title: 'A new look',
    items: [
      'A wide, low island with one card height for every page, a new Now Playing, Timer and forms, and Friends and Groups on their own pages.',
      'Settings opens in its own window from the gear at the top right of the card, in the colours of your theme.',
      'Chats get a taller card, so six or seven messages fit. You can turn it off in Settings.',
      'The Home pages no longer scroll, and Weather fits the card.',
      'The Astra welcome no longer overlaps its dots, and its steps are centred.',
    ],
  },
  {
    version: '0.8.5',
    title: 'Astra in the pill',
    items: [
      "Astra's eyes can be the whole resting pill: turn on Only the eyes in Settings to hide the clock.",
      'The Astra page disappears from the rail while the assistant is off.',
      'Updating from the old Dynamic Island now removes the old copy, so you no longer end up with both.',
    ],
  },
  {
    version: '0.8.4',
    title: 'A new look for Setup',
    items: [
      "The installer has a new design: a larger window with square corners and Astra's eyes, which blink and look around while it works.",
      "The uninstaller and the installer's welcome page now carry the same look.",
    ],
  },
  {
    version: '0.8.2',
    title: 'Back in your Start menu',
    items: [
      'Astra Isle is findable from Windows Search and the Start menu again. Updating from an older version could drop its shortcut; the update now puts it back.',
    ],
  },
  {
    version: '0.8.1',
    title: 'Meet Astra',
    items: [
      'Meet Astra (beta), a little voice assistant. Say what you need and she opens apps, controls music and volume, starts timers, searches the web and answers questions. She is off until you choose to use her.',
      'Start a focus session from any deadline, and see your streak and week in Study.',
      'Astra and Home have new icons on the rail.',
    ],
  },
  {
    version: '0.7.9',
    title: 'Profiles and Apple Music lyrics',
    items: [
      "Click someone's picture in Friends, requests, chats and groups to open their profile, then click their photo to see it full size.",
      'New profile photos are saved sharper, so they look good when opened full size.',
      'Lyrics now show for songs playing in Apple Music on Windows.',
      'New group and Join a group are now clear buttons at the top of Groups.',
      'Settings shows which version you have installed, next to Version.',
    ],
  },
  {
    version: '0.7.6',
    title: 'Prompter, deadlines and your week',
    items: [
      'Prompter (Tools): paste a script and read it as it scrolls at your pace, with speed, text size, mirror and fullscreen.',
      'Deadlines (Plan): add things with a date and time. In Settings, choose Deadline for what the pill shows, then hover the pill to see them all.',
      'Schedule (Plan): plan Monday to Sunday, and open fullscreen to see the whole week at once.',
    ],
  },
  {
    version: '0.7.5',
    title: 'Campus has its own build',
    items: [
      'The Campus tools for Fasilkom UI students (Verify Student, Due, Classes and Inbox) now come in their own build, Dynamic Island UI, so this version is the same for everyone.',
    ],
  },
  {
    version: '0.6.3',
    title: 'Better group chats',
    items: [
      'Group messages show who sent them, and who has read them. Run the updated groups.sql in Supabase to turn on read receipts.',
      'Press Shift+Enter for a new line in chats.',
      'Hover the pill during a group call to see who is in the voice chat.',
      'Choose your microphone and speaker in Settings, under Calls.',
      'Deafening also mutes you, and undeafening unmutes you.',
      'Read messages stay read after you sign out and back in.',
      'Fixed lyrics sometimes saying none were available, and the chat header scrolling away.',
    ],
  },
  {
    version: '0.6.2',
    title: 'Easier to read lyrics',
    items: [
      'Lyrics in Playing are bigger, wrap instead of cutting off, and fade with distance from the current line. Click a line to jump to it.',
      'Previous, play and next now sit on one row with the timeline and both times.',
      'Pick how the equalizer looks (Bars, Wave or Pulse) and its colour (Album, Accent or your own) in Settings, under Pill.',
    ],
  },
  {
    version: '0.6.1',
    title: 'A new look',
    items: [
      'The pages now sit in one bar at the bottom of the card. Tap a group to open it, then pick a page.',
      'Want the card to grow and shrink with each page? Pick Fits the page in Settings, under Size.',
      'While music plays, the pill shows the cover, the current lyric and the equalizer.',
      'A new song shows a Now playing alert with its cover. Click it to open Playing.',
      'Charging, battery and downloads show their progress along the bottom edge of the island.',
      'Playing, Weather and Timer are redesigned, Settings is grouped into sections, and the icons are cleaner.',
    ],
  },
  {
    version: '0.5.0',
    title: 'Group voice chat',
    items: [
      'Join a group voice chat from the group chat (up to 6 people per group).',
      'Hover the island while a call rings to see who is calling, with Answer and Decline.',
      'During a call the island becomes a pill with the timer, mute, deafen and end call.',
    ],
  },
  {
    version: '0.4.2',
    title: 'Groups and calls',
    items: [
      'Pick an icon and colour for a group, and rename it from Info.',
      'Groups have fullscreen chat, with your groups listed under your friends.',
      'Deafen button in calls, new mute and hang-up icons, and the island glows while someone is calling.',
      'The page arrows are gone to give pages more room.',
    ],
  },
  {
    version: '0.4.1',
    title: 'Call button',
    items: ['The call button next to Send is now a phone handset.'],
  },
  {
    version: '0.4.0',
    title: 'Group chats, voice calls',
    items: [
      'Create group chats with your friends from the new Groups page.',
      'Call a friend with the button next to Send in their chat. Audio goes straight between your apps.',
      'Sound volume slider and a keyboard sounds switch in Settings.',
      'Opening the app a second time no longer starts a second island.',
    ],
  },
  {
    version: '0.3.12',
    title: 'Sound effects',
    items: [
      'The island now makes small sounds as you use it: a tap when it opens, a soft close when it shuts, and a cue for each alert.',
      'Pick a sound pack in Settings (Mech, Basic, Bubble or Press), or mute it.',
    ],
  },
  {
    version: '0.3.11',
    title: 'Offline status, brightness',
    items: [
      'Friends now show as offline once your app has been closed for a few minutes, instead of staying Available.',
      'Changing the screen brightness shows an alert in the island.',
      'Chats group messages by day (Today, Yesterday, weekday or date).',
    ],
  },
  {
    version: '0.3.10',
    title: 'Smoother fullscreen',
    items: ['Fixed the island jumping for a moment when entering or leaving fullscreen chat.'],
  },
  {
    version: '0.3.9',
    title: 'Fullscreen chat',
    items: [
      'Chats have a fullscreen button: the island grows to fill the screen and shrinks back smoothly.',
      'In fullscreen your contacts sit on the left, so you can switch chats without leaving.',
      'Esc leaves fullscreen.',
    ],
  },
]

const SEEN_KEY = 'di.seenVersion'

/**
 * The release to announce for this launch, or null. A first install just records the version,
 * so the card only appears after an update, and only when the changelog has an entry for it.
 */
export function releaseToShow(current: string): Release | null {
  try {
    const seen = localStorage.getItem(SEEN_KEY)
    localStorage.setItem(SEEN_KEY, current)
    if (!seen || seen === current) return null
  } catch {
    return null
  }
  const r = CHANGELOG.find((x) => x.version === current)
  return r ?? null
}
