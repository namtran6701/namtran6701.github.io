// @ts-nocheck
import { bellSound } from "../../../lib/sounds/bell.ts";
import { bubbleSound } from "../../../lib/sounds/bubble.ts";
import { burstSound } from "../../../lib/sounds/burst.ts";
import { buzzSound } from "../../../lib/sounds/buzz.ts";
import { cameraSound } from "../../../lib/sounds/camera.ts";
import { checkSound } from "../../../lib/sounds/check.ts";
import { chimeSound } from "../../../lib/sounds/chime.ts";
import { closeSound } from "../../../lib/sounds/close.ts";
import { coinSound } from "../../../lib/sounds/coin.ts";
import { collapseSound } from "../../../lib/sounds/collapse.ts";
import { connectSound } from "../../../lib/sounds/connect.ts";
import { copySound } from "../../../lib/sounds/copy.ts";
import { deleteSound } from "../../../lib/sounds/delete.ts";
import { disconnectSound } from "../../../lib/sounds/disconnect.ts";
import { dismissSound } from "../../../lib/sounds/dismiss.ts";
import { dockSound } from "../../../lib/sounds/dock.ts";
import { dropSound } from "../../../lib/sounds/drop.ts";
import type { Sound } from "@/lib/sounds/engine";
import { errorSound } from "../../../lib/sounds/error.ts";
import { expandSound } from "../../../lib/sounds/expand.ts";
import { heartSound } from "../../../lib/sounds/heart.ts";
import { liftSound } from "../../../lib/sounds/lift.ts";
import { lockSound } from "../../../lib/sounds/lock.ts";
import { navigateSound } from "../../../lib/sounds/navigate.ts";
import { notifySound } from "../../../lib/sounds/notify.ts";
import { openSound } from "../../../lib/sounds/open.ts";
import { pingSound } from "../../../lib/sounds/ping.ts";
import { popSound } from "../../../lib/sounds/pop.ts";
import { pressSound } from "../../../lib/sounds/press.ts";
import { receiveSound } from "../../../lib/sounds/receive.ts";
import { refreshSound } from "../../../lib/sounds/refresh.ts";
import { revealSound } from "../../../lib/sounds/reveal.ts";
import { selectSound } from "../../../lib/sounds/select.ts";
import { sendSound } from "../../../lib/sounds/send.ts";
import { shutterSound } from "../../../lib/sounds/shutter.ts";
import { snapSound } from "../../../lib/sounds/snap.ts";
import { starSound } from "../../../lib/sounds/star.ts";
import { successSound } from "../../../lib/sounds/success.ts";
import { swipeSound } from "../../../lib/sounds/swipe.ts";
import { switchSound } from "../../../lib/sounds/switch.ts";
import { tapSound } from "../../../lib/sounds/tap.ts";
import { tickSound } from "../../../lib/sounds/tick.ts";
import { timerSound } from "../../../lib/sounds/timer.ts";
import { toggleOffSound, toggleOnSound } from "../../../lib/sounds/toggle.ts";
import { trashSound } from "../../../lib/sounds/trash.ts";
import { typeSound } from "../../../lib/sounds/type.ts";
import { unlockSound } from "../../../lib/sounds/unlock.ts";
import { warningSound } from "../../../lib/sounds/warning.ts";
import { whisperSound } from "../../../lib/sounds/whisper.ts";

export interface SoundItem {
  /** Registry slug of the sound's page. */
  slug: string;
  name: string;
  /** Keyboard shortcut on the sound board. */
  key?: string;
  /** Played in turn on each press; toggle alternates on and off. */
  sounds: Sound[];
}

export const SOUND_ITEMS: SoundItem[] = [
  // Numbers 1 to 0
  { slug: "tap-sound", name: "Tap", key: "1", sounds: [tapSound] },
  { slug: "press-sound", name: "Press", key: "2", sounds: [pressSound] },
  { slug: "type-sound", name: "Type", key: "3", sounds: [typeSound] },
  { slug: "select-sound", name: "Select", key: "4", sounds: [selectSound] },
  { slug: "toggle-sound", name: "Toggle", key: "5", sounds: [toggleOnSound, toggleOffSound] },
  { slug: "open-sound", name: "Open", key: "6", sounds: [openSound] },
  { slug: "close-sound", name: "Close", key: "7", sounds: [closeSound] },
  { slug: "navigate-sound", name: "Navigate", key: "8", sounds: [navigateSound] },
  { slug: "success-sound", name: "Success", key: "9", sounds: [successSound] },
  { slug: "error-sound", name: "Error", key: "0", sounds: [errorSound] },

  // Letters Q to P
  { slug: "warning-sound", name: "Warning", key: "q", sounds: [warningSound] },
  { slug: "notify-sound", name: "Notify", key: "w", sounds: [notifySound] },
  { slug: "copy-sound", name: "Copy", key: "e", sounds: [copySound] },
  { slug: "delete-sound", name: "Delete", key: "r", sounds: [deleteSound] },
  { slug: "drop-sound", name: "Drop", key: "t", sounds: [dropSound] },
  { slug: "tick-sound", name: "Tick", key: "y", sounds: [tickSound] },
  { slug: "shutter-sound", name: "Shutter", key: "u", sounds: [shutterSound] },
  { slug: "bell-sound", name: "Bell", key: "i", sounds: [bellSound] },
  { slug: "switch-sound", name: "Switch", key: "o", sounds: [switchSound] },
  { slug: "burst-sound", name: "Burst", key: "p", sounds: [burstSound] },

  // Letters A to L
  { slug: "camera-sound", name: "Camera", key: "a", sounds: [cameraSound] },
  { slug: "lock-sound", name: "Lock", key: "s", sounds: [lockSound] },
  { slug: "unlock-sound", name: "Unlock", key: "d", sounds: [unlockSound] },
  { slug: "coin-sound", name: "Coin", key: "f", sounds: [coinSound] },
  { slug: "chime-sound", name: "Chime", key: "g", sounds: [chimeSound] },
  { slug: "pop-sound", name: "Pop", key: "h", sounds: [popSound] },
  { slug: "trash-sound", name: "Trash", key: "j", sounds: [trashSound] },
  { slug: "heart-sound", name: "Heart", key: "k", sounds: [heartSound] },
  { slug: "buzz-sound", name: "Buzz", key: "l", sounds: [buzzSound] },

  // Letters Z to M
  { slug: "swipe-sound", name: "Swipe", key: "z", sounds: [swipeSound] },
  { slug: "refresh-sound", name: "Refresh", key: "x", sounds: [refreshSound] },
  { slug: "snap-sound", name: "Snap", key: "c", sounds: [snapSound] },
  { slug: "bubble-sound", name: "Bubble", key: "v", sounds: [bubbleSound] },
  { slug: "expand-sound", name: "Expand", key: "b", sounds: [expandSound] },
  { slug: "collapse-sound", name: "Collapse", key: "n", sounds: [collapseSound] },
  { slug: "ping-sound", name: "Ping", key: "m", sounds: [pingSound] },

  // Productivity & Interaction Pack
  { slug: "check-sound", name: "Check", sounds: [checkSound] },
  { slug: "send-sound", name: "Send", sounds: [sendSound] },
  { slug: "receive-sound", name: "Receive", sounds: [receiveSound] },
  { slug: "star-sound", name: "Star", sounds: [starSound] },
  { slug: "lift-sound", name: "Lift", sounds: [liftSound] },
  { slug: "dock-sound", name: "Dock", sounds: [dockSound] },
  { slug: "connect-sound", name: "Connect", sounds: [connectSound] },
  { slug: "disconnect-sound", name: "Disconnect", sounds: [disconnectSound] },
  { slug: "dismiss-sound", name: "Dismiss", sounds: [dismissSound] },
  { slug: "reveal-sound", name: "Reveal", sounds: [revealSound] },
  { slug: "timer-sound", name: "Timer", sounds: [timerSound] },
  { slug: "whisper-sound", name: "Whisper", sounds: [whisperSound] },
];
