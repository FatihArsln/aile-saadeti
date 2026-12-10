import type { GoalDef } from "./types"

export const goalDefs: Record<"de" | "tr", GoalDef[]> = {
  "de": [
    {
      "id": "bismillah",
      "title": "Bismillah bei jeder Mahlzeit",
      "description": "Diese Woche sagt die Familie vor dem Essen Bismillah."
    },
    {
      "id": "salam",
      "title": "Salam im Haus",
      "description": "Wir begrüßen uns mit As-salamu alaikum, wenn wir einen Raum betreten."
    },
    {
      "id": "bedtime-story",
      "title": "Eine Geschichte über den Propheten ﷺ‎",
      "description": "Wir lesen gemeinsam mindestens eine Geschichte und sprechen über die Lehre."
    },
    {
      "id": "sleep-dua",
      "title": "Dua vor dem Schlafen",
      "description": "Die Kinder üben das Schlaf-Dua, bevor das Licht ausgeht."
    }
  ],
  "tr": [
    {
      "id": "bismillah",
      "title": "Her öğünde Bismillah",
      "description": "Bu hafta aile, yemekten önce Bismillah desin."
    },
    {
      "id": "salam",
      "title": "Evde selam",
      "description": "Bir odaya girince birbirimize Esselamü aleyküm diyelim."
    },
    {
      "id": "bedtime-story",
      "title": "Peygamber Efendimiz ﷺ‎ hakkında bir hikâye",
      "description": "Birlikte en az bir hikâye okuyup dersini konuşalım."
    },
    {
      "id": "sleep-dua",
      "title": "Uyumadan önce dua",
      "description": "Çocuklar ışık kapanmadan uyku duasını çalışsın."
    }
  ]
}
