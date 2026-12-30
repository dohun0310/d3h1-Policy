"use client";

import { Calendar } from "@dohun0310/components/calendar";
import { Checkbox } from "@dohun0310/components/checkbox";
import { Slider } from "@dohun0310/components/slider";
import { Switch } from "@dohun0310/components/switch";
import { effectiveDate } from "@/lib/data/policy";

const [year, month, day] = effectiveDate.split("-").map(Number);
const effectiveDay = new Date(year, month - 1, day);

export default function HomeBanner() {
  return (
    // 장식이므로 inert로 두어 클릭, 키보드 초점, 스크린 리더에서 제외한다.
    <div inert className="relative h-56 lg:h-72 mb-10 lg:mb-14 overflow-hidden rounded-xl bg-purple-50 dark:bg-purple-900/40">
      <Calendar
        mode="single"
        selected={effectiveDay}
        month={effectiveDay}
        // 기본값인 현재 날짜를 쓰면 빌드한 날과 접속한 날이 달라 서버와 브라우저의 결과가 어긋난다.
        today={effectiveDay}
        hideNavigation
        className="absolute -left-18 sm:-left-4 -top-3 lg:left-10 lg:-top-6 -rotate-10 rounded-2xl border
          border-purple-200 dark:border-purple-800 p-4 lg:p-5 [--cell-size:--spacing(6)] lg:[--cell-size:--spacing(10)]"
        classNames={{ month_caption: "hidden" }}
      />
      <Switch
        defaultChecked
        className="hidden sm:inline-flex absolute left-[48%] top-14 lg:left-114 lg:top-18 scale-[2.6] lg:scale-[4] rotate-12
          data-[state=checked]:bg-purple-400"
      />
      <Slider
        defaultValue={[60]}
        className="hidden sm:flex absolute left-[42%] top-40 lg:left-108 lg:top-50 w-24 lg:scale-150 -rotate-8
          [&_[data-slot=slider-range]]:bg-purple-400 [&_[data-slot=slider-track]]:bg-purple-200
          dark:[&_[data-slot=slider-track]]:bg-purple-800 [&_[data-slot=slider-thumb]]:border-purple-400"
      />
      <div className="absolute right-4 sm:right-6 top-12 lg:right-20 lg:top-14 w-28 sm:w-36 lg:w-60 rotate-8
        flex flex-col gap-4 lg:gap-7 rounded-2xl border border-purple-200 dark:border-purple-800
        bg-background p-4 sm:p-5 lg:p-8"
      >
        {["w-full", "w-4/5", "w-3/5"].map((width, index) => (
          <div key={width} className="flex items-center gap-3 lg:gap-5">
            <Checkbox
              defaultChecked={index < 2}
              className="lg:scale-150 data-[state=checked]:bg-purple-600 data-[state=checked]:border-purple-600
                data-[state=checked]:text-white dark:data-[state=checked]:bg-purple-600"
            />
            <div className="flex-1">
              <div className={`h-2 lg:h-3 rounded-full bg-purple-100 dark:bg-purple-800 ${width}`} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
