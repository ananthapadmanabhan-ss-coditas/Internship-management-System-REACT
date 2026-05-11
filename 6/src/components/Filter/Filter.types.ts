import type { Track } from "../../services/Intern.service";

export interface TrackProps{
  onTrack:(track:Track)=>void
}