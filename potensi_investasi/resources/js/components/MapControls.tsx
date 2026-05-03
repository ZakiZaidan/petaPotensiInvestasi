import { Maximize, Minimize, RotateCcw, Download, Navigation } from 'lucide-react';

type Props = {
    onFullscreen: () => void;
    onReset: () => void;
    onLocate: () => void;
    onExport: () => void;
    isFullscreen: boolean;
};

export default function MapControls({ onFullscreen, onReset, onLocate, onExport, isFullscreen }: Props) {
    return (
        <div className="absolute right-4 top-4 z-[999] flex flex-col gap-2">
            {/* Fullscreen Toggle */}
            <button
                onClick={onFullscreen}
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-white shadow-lg hover:bg-slate-50 transition-colors"
                title={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
            >
                {isFullscreen ? <Minimize className="h-5 w-5 text-slate-700" /> : <Maximize className="h-5 w-5 text-slate-700" />}
            </button>

            {/* Reset View */}
            <button
                onClick={onReset}
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-white shadow-lg hover:bg-slate-50 transition-colors"
                title="Reset View"
            >
                <RotateCcw className="h-5 w-5 text-slate-700" />
            </button>

            {/* Locate Me */}
            <button
                onClick={onLocate}
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-white shadow-lg hover:bg-blue-50 transition-colors group"
                title="Locate Me"
            >
                <Navigation className="h-5 w-5 text-slate-700 group-hover:text-blue-600" />
            </button>

            {/* Export Map */}
            <button
                onClick={onExport}
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-white shadow-lg hover:bg-slate-50 transition-colors"
                title="Export Map"
            >
                <Download className="h-5 w-5 text-slate-700" />
            </button>
        </div>
    );
}
