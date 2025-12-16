"use client";

import { Canvas } from "@react-three/fiber";
import { useState } from "react";
import Gallery, { paintingDescriptions } from "@/components/Gallery";
import FirstPersonControls from "@/components/FirstPersonControls";
import Crosshair from "@/components/Crosshair";
import LiveCaption from "@/components/LiveCaption";
import { useVoicePlayer } from "@/hooks/useVoicePlayer";

interface PaintingData {
  title: string;
  imageUrl: string;
  description: string;
  audioKey?: string;
}

function TutorialModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const [currentPage, setCurrentPage] = useState(0);

  if (!isOpen) return null;

  const pages = [
    {
      title: "Chào mừng đến với Bảo tàng Lịch sử Việt Nam Hiện đại",
      content: (
        <div className="space-y-6">
          <p className="text-lg leading-relaxed text-amber-50">
            Triển lãm này tái hiện lại những dấu mốc lịch sử quan trọng của Việt
            Nam trong giai đoạn 1945-1975, từ ngày Tuyên ngôn Độc lập đến ngày
            thống nhất đất nước.
          </p>

          <div className="bg-gradient-to-br from-red-950 via-red-900 to-amber-950 p-6 rounded-lg border-2 border-yellow-600 shadow-xl relative overflow-hidden">
            {/* Decorative corner elements */}
            <div className="absolute top-0 left-0 w-16 h-16 border-t-4 border-l-4 border-yellow-500 rounded-tl-lg"></div>
            <div className="absolute top-0 right-0 w-16 h-16 border-t-4 border-r-4 border-yellow-500 rounded-tr-lg"></div>
            <div className="absolute bottom-0 left-0 w-16 h-16 border-b-4 border-l-4 border-yellow-500 rounded-bl-lg"></div>
            <div className="absolute bottom-0 right-0 w-16 h-16 border-b-4 border-r-4 border-yellow-500 rounded-br-lg"></div>

            <h3 className="text-2xl font-bold mb-6 text-yellow-400 text-center relative z-10">
              ⭐ Ba giai đoạn lịch sử ⭐
            </h3>
            <div className="space-y-5 relative z-10">
              <div className="bg-black bg-opacity-30 p-4 rounded-lg border-l-4 border-yellow-500">
                <h4 className="font-bold text-yellow-300 mb-2 text-lg flex items-center">
                  <span className="mr-3 text-2xl">🏛️</span>
                  Bối Cảnh 1 (1945-1946) - Tường bên phải
                </h4>
                <p className="text-amber-100 ml-10">
                  Khởi đầu nền độc lập: Tuyên ngôn Độc lập, Tổng tuyển cử đầu
                  tiên, và Lời kêu gọi Toàn quốc kháng chiến.
                </p>
              </div>

              <div className="bg-black bg-opacity-30 p-4 rounded-lg border-l-4 border-yellow-500">
                <h4 className="font-bold text-yellow-300 mb-2 text-lg flex items-center">
                  <span className="mr-3 text-2xl">⚔️</span>
                  Bối Cảnh 2 (1947-1954) - Tường phía trước
                </h4>
                <p className="text-amber-100 ml-10">
                  Kháng chiến chống Pháp: Chiến thắng Việt Bắc Thu Đông, Đại hội
                  Đảng lần thứ II, và đỉnh cao là Chiến thắng Điện Biên Phủ.
                </p>
              </div>

              <div className="bg-black bg-opacity-30 p-4 rounded-lg border-l-4 border-yellow-500">
                <h4 className="font-bold text-yellow-300 mb-2 text-lg flex items-center">
                  <span className="mr-3 text-2xl">🎖️</span>
                  Bối Cảnh 3 (1954-1975) - Tường bên trái
                </h4>
                <p className="text-amber-100 ml-10">
                  Kháng chiến chống Mỹ: Từ Nghị quyết 15, Phong trào Đồng khởi,
                  Tổng tiến công Tết Mậu Thân đến Đại thắng Mùa Xuân 1975.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-emerald-900 via-emerald-800 to-teal-900 p-5 rounded-lg border-2 border-yellow-500 shadow-lg">
            <p className="text-base text-center text-yellow-200 font-semibold">
              🥁 <strong className="text-yellow-300">Trung tâm phòng:</strong>{" "}
              Trống Đồng Đông Sơn - Biểu tượng văn hóa Việt Nam
            </p>
          </div>
        </div>
      ),
    },
    {
      title: "Hướng dẫn tham quan",
      content: (
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-amber-950 via-yellow-950 to-orange-950 p-6 rounded-lg border-2 border-yellow-600 shadow-xl">
            <h3 className="text-2xl font-bold mb-5 text-yellow-400 text-center">
              🎮 Điều khiển
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center space-x-3 bg-black bg-opacity-40 p-3 rounded-lg border border-yellow-700">
                <span className="bg-gradient-to-br from-yellow-700 to-yellow-900 px-4 py-2 rounded font-mono font-bold text-yellow-100 shadow-md">
                  W A S D
                </span>
                <span className="text-amber-100 font-medium">Di chuyển</span>
              </div>
              <div className="flex items-center space-x-3 bg-black bg-opacity-40 p-3 rounded-lg border border-yellow-700">
                <span className="bg-gradient-to-br from-yellow-700 to-yellow-900 px-4 py-2 rounded text-2xl shadow-md">
                  🖱️
                </span>
                <span className="text-amber-100 font-medium">
                  Nhìn xung quanh
                </span>
              </div>
              <div className="flex items-center space-x-3 bg-black bg-opacity-40 p-3 rounded-lg border border-yellow-700">
                <span className="bg-gradient-to-br from-yellow-700 to-yellow-900 px-4 py-2 rounded font-bold text-yellow-100 shadow-md">
                  Click
                </span>
                <span className="text-amber-100 font-medium">Khóa chuột</span>
              </div>
              <div className="flex items-center space-x-3 bg-black bg-opacity-40 p-3 rounded-lg border border-yellow-700">
                <span className="bg-gradient-to-br from-yellow-700 to-yellow-900 px-4 py-2 rounded font-bold text-yellow-100 shadow-md">
                  ESC
                </span>
                <span className="text-amber-100 font-medium">
                  Mở khóa chuột
                </span>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-teal-950 via-emerald-950 to-green-950 p-6 rounded-lg border-2 border-yellow-600 shadow-xl relative">
            {/* Decorative pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-4 left-4 w-20 h-20 border-4 border-yellow-500 rounded-full"></div>
              <div className="absolute bottom-4 right-4 w-20 h-20 border-4 border-yellow-500 rounded-full"></div>
            </div>

            <h3 className="text-2xl font-bold mb-5 text-yellow-400 text-center relative z-10">
              🗺️ Thứ tự tham quan đề xuất
            </h3>
            <div className="space-y-4 relative z-10">
              <div className="flex items-start space-x-4 bg-black bg-opacity-40 p-4 rounded-lg border-l-4 border-yellow-500">
                <span className="bg-gradient-to-br from-red-700 to-red-900 text-yellow-200 px-3 py-2 rounded-lg font-bold text-sm shadow-md flex-shrink-0">
                  Bước 1
                </span>
                <p className="text-amber-100 leading-relaxed">
                  <strong className="text-yellow-300">Tường bên phải</strong> -
                  Bối Cảnh 1 (1945-1946): Bắt đầu từ ảnh 1 đến ảnh 5 theo chiều
                  từ cửa vào → sau phòng
                </p>
              </div>
              <div className="flex items-start space-x-4 bg-black bg-opacity-40 p-4 rounded-lg border-l-4 border-yellow-500">
                <span className="bg-gradient-to-br from-red-700 to-red-900 text-yellow-200 px-3 py-2 rounded-lg font-bold text-sm shadow-md flex-shrink-0">
                  Bước 2
                </span>
                <p className="text-amber-100 leading-relaxed">
                  <strong className="text-yellow-300">Tường phía trước</strong>{" "}
                  - Bối Cảnh 2 (1947-1954): Xem 5 bức tranh từ phải sang trái
                </p>
              </div>
              <div className="flex items-start space-x-4 bg-black bg-opacity-40 p-4 rounded-lg border-l-4 border-yellow-500">
                <span className="bg-gradient-to-br from-red-700 to-red-900 text-yellow-200 px-3 py-2 rounded-lg font-bold text-sm shadow-md flex-shrink-0">
                  Bước 3
                </span>
                <p className="text-amber-100 leading-relaxed">
                  <strong className="text-yellow-300">Tường bên trái</strong> -
                  Bối Cảnh 3 (1954-1975): Xem 5 bức tranh theo chiều từ sau →
                  cửa vào
                </p>
              </div>
              <div className="flex items-start space-x-4 bg-gradient-to-r from-red-950 to-red-900 p-4 rounded-lg border-2 border-yellow-500 shadow-lg">
                <span className="bg-yellow-600 text-red-950 px-3 py-2 rounded-lg font-bold text-sm shadow-md flex-shrink-0">
                  Đặc biệt
                </span>
                <p className="text-yellow-100 leading-relaxed font-semibold">
                  <strong className="text-yellow-300">
                    Tường sau (giữa phòng)
                  </strong>
                  : Bản Tuyên ngôn Độc lập - Văn kiện quan trọng nhất
                </p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-orange-950 via-amber-950 to-yellow-950 p-5 rounded-lg border-2 border-yellow-600 shadow-xl">
            <h3 className="text-xl font-bold mb-4 text-yellow-400 flex items-center justify-center">
              <span className="mr-2 text-2xl">💡</span>
              Mẹo tham quan
            </h3>
            <ul className="space-y-3 text-amber-100">
              <li className="flex items-start space-x-3">
                <span className="text-yellow-400 font-bold text-lg flex-shrink-0">
                  •
                </span>
                <span>
                  Đến <strong className="text-yellow-300">gần tranh</strong> để
                  tự động phát âm thanh hướng dẫn
                </span>
              </li>
              <li className="flex items-start space-x-3">
                <span className="text-yellow-400 font-bold text-lg flex-shrink-0">
                  •
                </span>
                <span>
                  <strong className="text-yellow-300">Click vào tranh</strong>{" "}
                  để xem chi tiết và mô tả đầy đủ
                </span>
              </li>
              <li className="flex items-start space-x-3">
                <span className="text-yellow-400 font-bold text-lg flex-shrink-0">
                  •
                </span>
                <span>
                  Phụ đề sẽ hiển thị ở{" "}
                  <strong className="text-yellow-300">cuối màn hình</strong> khi
                  có âm thanh
                </span>
              </li>
              <li className="flex items-start space-x-3">
                <span className="text-yellow-400 font-bold text-lg flex-shrink-0">
                  •
                </span>
                <span>
                  Đứng trước{" "}
                  <strong className="text-yellow-300">Trống Đồng</strong> để
                  ngắm nhìn biểu tượng văn hóa
                </span>
              </li>
            </ul>
          </div>
        </div>
      ),
    },
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-95 flex items-center justify-center z-50 backdrop-blur-sm">
      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(120, 53, 15, 0.3);
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: linear-gradient(180deg, #eab308, #ca8a04);
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(180deg, #fbbf24, #eab308);
        }
      `}</style>
      <div className="custom-scrollbar bg-gradient-to-br from-red-950 via-amber-950 to-yellow-950 rounded-2xl shadow-2xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto border-4 border-yellow-600">
        <div className="bg-gradient-to-r from-red-900 via-red-800 to-amber-900 p-6 rounded-t-2xl border-b-4 border-yellow-600 relative overflow-hidden">
          {/* Decorative pattern overlay */}
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-0 left-0 w-32 h-32 border-8 border-yellow-500 rounded-full -translate-x-16 -translate-y-16"></div>
            <div className="absolute top-0 right-0 w-32 h-32 border-8 border-yellow-500 rounded-full translate-x-16 -translate-y-16"></div>
          </div>

          <h2 className="text-3xl font-bold text-yellow-200 text-center relative z-10 drop-shadow-lg">
            {pages[currentPage].title}
          </h2>
          <div className="flex justify-center mt-5 space-x-3 relative z-10">
            {pages.map((_, index) => (
              <div
                key={index}
                className={`h-3 rounded-full transition-all shadow-md ${
                  index === currentPage
                    ? "bg-yellow-400 w-12 shadow-yellow-500"
                    : "bg-yellow-800 w-3 hover:bg-yellow-700"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="p-8 text-white">{pages[currentPage].content}</div>

        <div className="bg-gradient-to-r from-stone-950 via-amber-950 to-stone-950 p-6 rounded-b-2xl border-t-2 border-yellow-700 flex justify-between items-center">
          <button
            onClick={() => setCurrentPage(Math.max(0, currentPage - 1))}
            disabled={currentPage === 0}
            className={`px-6 py-3 rounded-lg font-bold transition-all shadow-lg ${
              currentPage === 0
                ? "bg-stone-800 text-stone-600 cursor-not-allowed"
                : "bg-gradient-to-r from-yellow-700 to-yellow-600 hover:from-yellow-600 hover:to-yellow-500 text-red-950 shadow-yellow-700"
            }`}
          >
            ← Trước
          </button>

          <span className="text-yellow-400 font-semibold text-lg">
            Trang {currentPage + 1} / {pages.length}
          </span>

          {currentPage < pages.length - 1 ? (
            <button
              onClick={() => setCurrentPage(currentPage + 1)}
              className="px-6 py-3 rounded-lg font-bold bg-gradient-to-r from-yellow-700 to-yellow-600 hover:from-yellow-600 hover:to-yellow-500 text-red-950 transition-all shadow-lg shadow-yellow-700"
            >
              Tiếp →
            </button>
          ) : (
            <button
              onClick={onClose}
              className="px-6 py-3 rounded-lg font-bold bg-gradient-to-r from-emerald-700 to-teal-700 hover:from-emerald-600 hover:to-teal-600 text-yellow-100 transition-all shadow-lg shadow-emerald-700"
            >
              Bắt đầu tham quan ✓
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function PaintingModal({
  painting,
  onClose,
}: {
  painting: PaintingData | null;
  onClose: () => void;
  voiceState: any;
  voiceControls: any;
}) {
  if (!painting) return null;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-90 flex z-50"
      onClick={onClose}
    >
      <div
        className="relative w-full h-full flex"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Main image area */}
        <div className="flex-1 flex flex-col items-center justify-center p-8">
          <img
            src={painting.imageUrl || "/placeholder.svg"}
            alt={painting.title}
            className="max-w-full max-h-full object-contain"
          />
        </div>

        {/* Description overlay panel */}
        <style jsx>{`
          .painting-scrollbar::-webkit-scrollbar {
            width: 6px;
          }
          .painting-scrollbar::-webkit-scrollbar-track {
            background: rgba(0, 0, 0, 0.3);
            border-radius: 3px;
          }
          .painting-scrollbar::-webkit-scrollbar-thumb {
            background: rgba(74, 222, 128, 0.5);
            border-radius: 3px;
          }
          .painting-scrollbar::-webkit-scrollbar-thumb:hover {
            background: rgba(74, 222, 128, 0.8);
          }
        `}</style>
        <div className="painting-scrollbar w-96 h-full bg-black bg-opacity-80 text-white p-8 flex flex-col justify-start overflow-y-auto">
          {/* Top controls */}
          <div className="flex justify-end items-center mb-8 space-x-4">
            {/* Zoom icon */}
            <button className="text-white hover:text-gray-300 text-xl">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle
                  cx="11"
                  cy="11"
                  r="8"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <path
                  d="m21 21-4.35-4.35"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <path d="M11 8v6" stroke="currentColor" strokeWidth="2" />
                <path d="M8 11h6" stroke="currentColor" strokeWidth="2" />
              </svg>
            </button>

            {/* Close button */}
            <button
              onClick={onClose}
              className="text-white hover:text-gray-300 text-2xl font-light leading-none"
            >
              ×
            </button>
          </div>

          {/* Title */}
          <h2 className="text-2xl font-light mb-6 text-green-400 leading-tight">
            {painting.title}
          </h2>

          {/* Description content */}
          <div className="text-gray-200 leading-relaxed space-y-4 text-sm flex-1">
            <p className="font-light text-base">{painting.description}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const [selectedPainting, setSelectedPainting] = useState<PaintingData | null>(
    null
  );
  const [showTutorial, setShowTutorial] = useState(true);
  const [galleryVoiceState, galleryVoiceControls] = useVoicePlayer();
  const [currentAudioKey, setCurrentAudioKey] = useState<string | null>(null);

  // Get painting data for current audio
  const getCurrentPaintingData = () => {
    if (currentAudioKey) {
      return paintingDescriptions[currentAudioKey];
    }
    return null;
  };

  const handlePaintingClick = (paintingData: PaintingData) => {
    setSelectedPainting(paintingData);
    if (document.pointerLockElement) {
      document.exitPointerLock();
    }
  };

  const handleCloseModal = () => {
    setSelectedPainting(null);
    setTimeout(() => {
      document.body.requestPointerLock();
    }, 100);
  };

  return (
    <div className="w-full h-screen bg-black">
      <Canvas
        camera={{
          position: [0, 1.6, 4],
          fov: 75,
          near: 0.1,
          far: 100,
        }}
        shadows
      >
        <Gallery
          onPaintingClick={handlePaintingClick}
          voiceState={galleryVoiceState}
          voiceControls={galleryVoiceControls}
          currentAudioKey={currentAudioKey}
          setCurrentAudioKey={setCurrentAudioKey}
        />
        <FirstPersonControls onPaintingClick={handlePaintingClick} />
      </Canvas>

      <Crosshair />

      {/* Tutorial Modal */}
      <TutorialModal
        isOpen={showTutorial}
        onClose={() => setShowTutorial(false)}
      />

      {/* Live Caption for proximity-triggered audio */}
      <LiveCaption
        currentTime={galleryVoiceState.currentTime}
        isPlaying={galleryVoiceState.isPlaying}
        audioId={currentAudioKey || undefined}
        description={getCurrentPaintingData()?.description}
        duration={galleryVoiceState.duration}
      />

      <div className="absolute top-4 left-4 text-white z-10">
        <h1 className="text-2xl font-bold mb-2">Phòng Triển Lãm 3D</h1>
        <button
          onClick={() => setShowTutorial(true)}
          className="mb-2 px-4 py-2 bg-amber-700 hover:bg-amber-600 rounded-lg text-sm font-semibold transition-all"
        >
          📖 Xem lại hướng dẫn
        </button>
        <div className="text-sm opacity-80 space-y-1">
          <p>WASD: Di chuyển</p>
          <p>Chuột: Nhìn xung quanh</p>
          <p>Click để khóa chuột</p>
          <p>Ngắm vào tranh và click để xem chi tiết</p>
          <p>Đến gần tranh để nghe mô tả tự động</p>
        </div>
      </div>

      <PaintingModal
        painting={selectedPainting}
        onClose={handleCloseModal}
        voiceState={galleryVoiceState}
        voiceControls={galleryVoiceControls}
      />
    </div>
  );
}
