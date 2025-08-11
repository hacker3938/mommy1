
"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { differenceInDays } from "date-fns";

const DATES = {
  nextMeeting: new Date(new Date().getFullYear(), 11, 25), // Dec 25th this year
  birthday: new Date(new Date().getFullYear() + 1, 1, 14), // Feb 14th next year
  anniversary: new Date(new Date().getFullYear() + 1, 0, 1), // Jan 1st next year
  relationshipStart: new Date(new Date().getFullYear() - 1, 6, 15), // July 15th last year
};

const CountdownItem = ({ title, text }: { title: string; text: string }) => (
  <div className="mb-4 last:mb-0">
    <h3 className="font-bold text-lg text-primary">{title}</h3>
    <p className="font-body text-card-foreground/80">{text}</p>
  </div>
);

export function Countdowns() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000 * 60 * 60); // Update once an hour
    return () => clearInterval(timer);
  }, []);

  const daysToMeeting = Math.max(0, differenceInDays(DATES.nextMeeting, now));
  const daysToBirthday = Math.max(0, differenceInDays(DATES.birthday, now));
  const daysToAnniversary = Math.max(0, differenceInDays(DATES.anniversary, now));
  const daysTogether = Math.max(0, differenceInDays(now, DATES.relationshipStart));

  return (
    <Card className="bg-card/70 backdrop-blur-sm h-full">
      <CardHeader>
        <CardTitle>Our Timeline</CardTitle>
      </CardHeader>
      <CardContent>
        <CountdownItem
          title="Next Meeting"
          text={`Only ${daysToMeeting} days left until I get to annoy you in person, Mommy 😜`}
        />
        <CountdownItem
          title="Your Birthday"
          text={`Counting down to the day my queen was born 👑 (${daysToBirthday} days)`}
        />
        <CountdownItem
          title="Our Anniversary"
          text={`${daysToAnniversary} days until I claim you all over again, Mommy 💋`}
        />
        <CountdownItem
          title="Relationship Counter"
          text={`We’ve been driving each other crazy for ${daysTogether} days… and I’m not stopping.`}
        />
      </CardContent>
    </Card>
  );
}
