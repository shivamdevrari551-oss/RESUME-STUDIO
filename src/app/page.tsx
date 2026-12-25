"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { StudioMode, StudioNavbar } from "@/components/studio/StudioNavbar";
import { ShowroomView } from "@/components/studio/ShowroomView";
import {
  WorkbenchTool,
  WorkbenchView,
} from "@/components/workbench/WorkbenchView";
import { useResumeStorage } from "@/hooks/useResumeStorage";
import { TemplateId } from "@/types/resume";

export default function HomePage() {
  const {
    resume,
    saveStatus,
    lastSavedAt,
    updateResume,
    resetToSample,
    clearAll,
  } = useResumeStorage();

  const [mode, setMode] = useState<StudioMode>("showroom");
  const [workbenchTool, setWorkbenchTool] = useState<WorkbenchTool>("personal");
  const [dropSequence, setDropSequence] = useState(0);

  const handleDropToWorkbench = (templateId: TemplateId) => {
    updateResume((prev) => ({ ...prev, template: templateId }));
    setDropSequence((s) => s + 1);
    setMode("workbench");
  };

  const handleDownloadPdf = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-[#0C0C0C] text-[#D7E2EA]">
      <StudioNavbar
        mode={mode}
        onModeChange={setMode}
        saveStatus={saveStatus}
        lastSavedAt={lastSavedAt}
        onDownloadPdf={handleDownloadPdf}
        onDropTemplateToWorkbench={(tplId) =>
          handleDropToWorkbench(tplId as TemplateId)
        }
      />

      <AnimatePresence mode="wait">
        {mode === "showroom" ? (
          <motion.main
            key="showroom"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="no-print"
          >
            <ShowroomView
              resume={resume}
              onSelectTemplate={(template) =>
                updateResume((prev) => ({ ...prev, template }))
              }
              onDropToWorkbench={handleDropToWorkbench}
              onUpdateCustomization={(patch) =>
                updateResume((prev) => ({
                  ...prev,
                  customization: { ...prev.customization, ...patch },
                  accentColor:
                    patch.accentColor ?? prev.customization.accentColor,
                }))
              }
              onEnterWorkbench={(openAi) => {
                setWorkbenchTool(openAi ? "ai" : "personal");
                setMode("workbench");
              }}
            />
          </motion.main>
        ) : (
          <motion.main
            key="workbench"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
          >
            <WorkbenchView
              resume={resume}
              initialTool={workbenchTool}
              dropSequence={dropSequence}
              onChange={updateResume}
              onResetSample={resetToSample}
              onClearAll={clearAll}
              onDownloadPdf={handleDownloadPdf}
            />
          </motion.main>
        )}
      </AnimatePresence>
    </div>
  );
}
