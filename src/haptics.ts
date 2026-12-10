import {Capacitor} from '@capacitor/core';
import {Haptics,ImpactStyle,NotificationType} from '@capacitor/haptics';

export type HapticCue='navigate'|'confirm'|'correct'|'incorrect'|'complete';
export function playHaptic(cue:HapticCue,enabled:boolean) {
 if(!enabled || !Capacitor.isNativePlatform() || !Capacitor.isPluginAvailable('Haptics'))return;
 const run=()=>{
  switch(cue){
   case 'navigate':return Haptics.impact({style:ImpactStyle.Light});
   case 'confirm':return Haptics.impact({style:ImpactStyle.Medium});
   case 'correct':return Haptics.notification({type:NotificationType.Success});
   case 'incorrect':return Haptics.notification({type:NotificationType.Warning});
   case 'complete':return Haptics.impact({style:ImpactStyle.Heavy});
  }
 };
 void Promise.resolve().then(run).catch(()=>{});
}
