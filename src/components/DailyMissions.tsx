import React from "react";
import { DailyTask } from "../types";
import { Check, Flame, Trophy, Award } from "lucide-react";

interface DailyMissionsProps {
  tasks: DailyTask[];
  onClaimReward: (taskId: string) => void;
  onIncrementTaskProgress: (taskId: string, amount: number) => void; 
}

export default function DailyMissions({ tasks, onClaimReward, onIncrementTaskProgress }: DailyMissionsProps) {
  const getDifficultyStyles = (diff: "Easy" | "Medium" | "Hard") => {
    switch (diff) {
      case "Easy":
        return {
          bg: "bg-emerald-500/10 border-emerald-500/20",
          text: "text-emerald-400",
          progressBg: "bg-emerald-500",
          badge: "bg-emerald-500/20 text-emerald-400"
        };
      case "Medium":
        return {
          bg: "bg-yellow-500/10 border-yellow-500/20",
          text: "text-yellow-400",
          progressBg: "bg-yellow-500",
          badge: "bg-yellow-500/20 text-yellow-400"
        };
      case "Hard":
        return {
          bg: "bg-red-500/10 border-red-500/20",
          text: "text-red-400",
          progressBg: "bg-red-500",
          badge: "bg-red-500/20 text-red-400"
        };
    }
  };

  return (
    <div id="daily-missions-section" className="bg-slate-900/60 backdrop-blur-md rounded-2xl p-5 border border-purple-500/20 shadow-xl">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Trophy className="w-5 h-5 text-yellow-400" />
          <h3 className="text-md font-bold tracking-tight text-white uppercase font-sans">
            Daily Missions
          </h3>
        </div>
        <div className="flex items-center space-x-1 bg-yellow-400/10 text-yellow-400 text-xs px-2.5 py-1 rounded-full font-bold">
          <Flame className="w-3.5 h-3.5 animate-pulse" />
          <span>Reset in 8h 47m</span>
        </div>
      </div>

      <p className="text-slate-400 text-xs mb-5 font-sans leading-relaxed">
        Earn Coins and massive Level XP boosts by completing current missions. Completed missions unlock the claim buttons!
      </p>

      <div className="space-y-4">
        {tasks.map((task) => {
          const style = getDifficultyStyles(task.difficulty);
          const percent = Math.min((task.progress / task.maxProgress) * 100, 100);
          const isTaskCompleted = task.progress >= task.maxProgress;

          return (
            <div
              key={task.id}
              id={`task-item-${task.id}`}
              className={`p-4 rounded-xl border ${style.bg} transition-all duration-300 relative overflow-hidden`}
            >
              {/* Subtle visual gradient background if completed */}
              {isTaskCompleted && !task.claimed && (
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600/5 to-yellow-500/5 pointer-events-none" />
              )}

              <div className="flex items-start justify-between mb-2">
                <div>
                  <div className="flex items-center space-x-2 mb-1">
                    <span className={`text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded ${style.badge}`}>
                      {task.difficulty}
                    </span>
                    <span className="text-[10px] text-purple-300 font-mono">
                      +{task.xpReward} XP
                    </span>
                  </div>
                  <h4 className="text-sm font-semibold text-white tracking-wide">
                    {task.title}
                  </h4>
                  <p className="text-xs text-slate-400 mt-0.5 font-sans">
                    {task.description}
                  </p>
                </div>

                {/* Progress helper simulator button */}
                {!isTaskCompleted && (
                  <button
                    onClick={() => onIncrementTaskProgress(task.id, 5)}
                    className="text-[10px] px-2 py-1 bg-purple-500/20 hover:bg-purple-500 hover:text-white text-purple-300 rounded font-medium transition-all duration-150"
                  >
                    Simulate Work
                  </button>
                )}
              </div>

              {/* Progress and Action layout */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-3 sm:space-y-0 mt-3 pt-2 border-t border-slate-800/50">
                {/* Progress bar container */}
                <div className="flex-1 mr-4">
                  <div className="flex justify-between text-[11px] mb-1 font-mono text-slate-400">
                    <span>Progress</span>
                    <span className="font-bold text-slate-200">
                      {task.progress} / {task.maxProgress}
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${style.progressBg} transition-all duration-500 rounded-full`}
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                </div>

                {/* Reward details / Claim trigger */}
                <div className="flex items-center justify-between sm:justify-end space-x-3">
                  <div className="flex items-center space-x-1.5 text-xs text-yellow-400 font-bold bg-yellow-400/5 px-2 py-1 rounded">
                    <span>🟡</span>
                    <span className="font-mono">+{task.coinReward}</span>
                  </div>

                  {task.claimed ? (
                    <div className="flex items-center space-x-1 text-xs text-slate-500 font-bold px-3 py-1.5 bg-slate-800 rounded-xl">
                      <Check className="w-3.5 h-3.5 text-slate-500" />
                      <span>Claimed</span>
                    </div>
                  ) : isTaskCompleted ? (
                    <button
                      id={`claim-reward-${task.id}`}
                      onClick={() => onClaimReward(task.id)}
                      className="px-4 py-1.5 rounded-xl bg-gradient-to-r from-yellow-500 to-purple-600 text-slate-950 font-black text-xs hover:brightness-110 shadow-lg shadow-yellow-500/20 active:scale-95 transition-all duration-150 animate-bounce cursor-pointer"
                    >
                      CLAIM REWARD
                    </button>
                  ) : (
                    <div className="text-[10px] text-slate-500 uppercase tracking-widest font-black pr-2">
                      In-Progress
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
