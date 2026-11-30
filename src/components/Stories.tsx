import pipDesk from "@/assets/pip-desk.webp";
import mediaKeys from "@/assets/media-keys.webp";
import livingRoom from "@/assets/living-room.webp";
import kitchenMini from "@/assets/kitchen-mini.webp";
import { FeatureStory, type Story } from "./FeatureStory";
import { PipFloat } from "./PipFloat";
import { MiniBarFloat } from "./MiniBarFloat";

// Only features that ship today (see Tubo/CLAUDE.md roadmap). Photos are generated with Higgsfield.
const STORIES: Story[] = [
  {
    label: "Picture-in-Picture",
    title: "Keep watching while you work.",
    body: "Pop any video into a Picture-in-Picture window that floats above everything else, so the tutorial stays right next to your code.",
    image: pipDesk,
    alt: "A developer at night with a code editor open and a small floating video in the corner of the screen",
    overlay: <PipFloat />,
  },
  {
    label: "Mini player",
    title: "Shrink it down, keep it playing.",
    body: "Turn Tubo into a small player that stays on top of your other windows. Keep the video, or switch to a slim bar with the song and its cover. Play, skip, like or dislike without leaving what you are doing. One click brings the full window back.",
    image: kitchenMini,
    alt: "A person cooking in a warm, dimly lit kitchen at night, with a laptop open on the counter",
    overlay: <MiniBarFloat />,
  },
  {
    label: "Media keys",
    title: "The play key just works.",
    body: "Play and pause from your keyboard or your headphones. On a Mac, Tubo shows up in Now Playing and Control Center, and puts a small player in the menu bar. On Linux it shows up in your desktop's media controls, like the Omarchy top bar.",
    image: mediaKeys,
    alt: "A finger pressing the play and pause key on a laptop keyboard",
  },
  {
    label: "Tabs",
    title: "Music in one tab, videos in the next.",
    body: "Open YouTube and YouTube Music side by side in browser-style tabs. Tubo remembers them, so they are still there the next time you open it.",
    image: livingRoom,
    alt: "A laptop playing a concert on a coffee table in a cozy living room at night",
  },
];

export function Stories() {
  return (
    <section className="px-4 pb-28 sm:px-6 md:pb-40">
      <div className="mx-auto flex max-w-6xl flex-col gap-24 md:gap-36">
        {STORIES.map((story, i) => (
          <FeatureStory key={story.label} story={story} flip={i % 2 === 1} />
        ))}
      </div>
    </section>
  );
}
