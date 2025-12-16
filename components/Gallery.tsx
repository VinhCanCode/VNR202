"use client";

import { useRef } from "react";
import type { Mesh } from "three";
import { useTexture, Text, useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import ProximityAudioTrigger from "./ProximityAudioTrigger";
import { useVoicePlayer } from "@/hooks/useVoicePlayer";

// Component Trống Đồng trong tủ kính với mô hình 3D GLB và Turntable animation
function BronzeDrum({ position }: { position: [number, number, number] }) {
  const { scene } = useGLTF("/trong_ong_ong_son_-_viet_nam.glb");
  const drumRef = useRef<any>(null);

  // Turntable animation: xoay liên tục quanh trục Y
  useFrame((state, delta) => {
    if (drumRef.current) {
      drumRef.current.rotation.y += delta * 0.3;
    }
  });

  return (
    <group position={position}>
      {/* 3D model của Trống Đồng với animation */}
      <group ref={drumRef}>
        <primitive
          object={scene}
          scale={0.11}
          position={[0, -0.55, 0]}
          rotation={[0, 0, 0]}
          castShadow
          receiveShadow
        />
      </group>

      {/* Ambient glow effect */}
      <pointLight
        position={[0, 0.5, 0]}
        intensity={15}
        color="#DAA520"
        distance={3}
        decay={2}
      />
    </group>
  );
}

// Component Pháo đầu thế kỷ 20
function ArtilleryCannon({ position }: { position: [number, number, number] }) {
  const { scene } = useGLTF("/early_1900s_artillery_cannon.glb");

  return (
    <group position={position}>
      <primitive
        object={scene}
        scale={2}
        position={[0, 0, 0]}
        rotation={[0, -Math.PI / 40, 0]}
        castShadow
        receiveShadow
      />
    </group>
  );
}

// Component Máy bay MiG-21
function MiG21Fighter({ position }: { position: [number, number, number] }) {
  const { scene } = useGLTF("/mig-21smt_fishbed-k.glb");

  return (
    <group position={position}>
      <primitive
        object={scene}
        scale={4}
        position={[0, 0, 0]}
        rotation={[0, -Math.PI / 1 - 0.4, 0]}
        castShadow
        receiveShadow
      />
    </group>
  );
}

// Component khung tranh ornate
function OrnateFrame({
  position,
  rotation = [0, 0, 0],
  title,
  imageUrl,
  size = [2, 1.5],
  isCircular = false,
  paintingData,
  onPaintingClick,
}: {
  position: [number, number, number];
  rotation?: [number, number, number];
  title: string;
  imageUrl: string;
  size?: [number, number];
  isCircular?: boolean;
  paintingData: any;
  onPaintingClick: (paintingData: any) => void;
}) {
  const texture = useTexture(imageUrl);

  return (
    <group position={position} rotation={rotation}>
      {/* Outer ornate frame */}
      <mesh>
        <boxGeometry args={[size[0] + 0.4, size[1] + 0.4, 0.15]} />
        <meshStandardMaterial color="#d4af37" />
      </mesh>

      {/* Inner frame */}
      <mesh position={[0, 0, 0.08]}>
        <boxGeometry args={[size[0] + 0.2, size[1] + 0.2, 0.1]} />
        <meshStandardMaterial color="#8B4513" />
      </mesh>

      {/* Painting */}
      <mesh
        position={[0, 0, 0.16]}
        onClick={() => onPaintingClick(paintingData)}
        onPointerOver={(e: any) => {
          e.stopPropagation();
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={(e: any) => {
          e.stopPropagation();
          document.body.style.cursor = "auto";
        }}
        userData={{ paintingData }}
      >
        <planeGeometry args={size} />
        <meshStandardMaterial map={texture} color="white" />
      </mesh>

      {/* Classical nameplate */}
      <mesh position={[0, -size[1] / 2 - 0.4, 0.1]}>
        <boxGeometry args={[size[0] * 0.8, 0.3, 0.05]} />
        <meshStandardMaterial color="#2c1810" />
      </mesh>

      {/* Title text */}
      <Text
        position={[0, -size[1] / 2 - 0.4, 0.13]}
        fontSize={0.1}
        color="#d4af37"
        anchorX="center"
        anchorY="middle"
        maxWidth={size[0] * 0.7}
        textAlign="center"
        fontWeight="bold"
      >
        {title}
      </Text>
    </group>
  );
}

interface PaintingData {
  title: string;
  imageUrl: string;
  description: string;
  audioKey: string;
}

export const paintingDescriptions: Record<string, PaintingData> = {
  BoiCanh1_Anh1: {
    // Lấy từ LichSuVietNamHienDai.GiaiDoan1_1945_1946.items[0]
    title: "Tuyên ngôn Độc lập (2/9/1945)",
    imageUrl: "/BoiCanh1_Anh1.png",
    description:
      "Ngày 2/9/1945, tại Quảng trường Ba Đình, Chủ tịch Hồ Chí Minh đã đọc Tuyên ngôn Độc lập, long trọng tuyên bố khai sinh ra nước Việt Nam Dân chủ Cộng hòa. Nội dung chính của Tuyên ngôn là khẳng định quyền bình đẳng, quyền sống, quyền tự do của tất cả các dân tộc trên thế giới, đồng thời tuyên bố dứt khoát rằng dân tộc Việt Nam quyết đem tất cả tinh thần và lực lượng, tính mệnh và của cải để giữ vững nền độc lập vừa giành được.",
    audioKey: "BoiCanh1_Anh1",
  },

  BoiCanh1_Anh2: {
    // Lấy từ LichSuVietNamHienDai.GiaiDoan1_1945_1946.items[1]
    title: "Chỉ thị “Kháng chiến kiến quốc” (25/11/1945)",
    imageUrl: "/BoiCanh1_Anh2.png",
    description:
      "Ngày 25/11/1945, Ban Chấp hành Trung ương Đảng ra Chỉ thị “Kháng chiến kiến quốc” để định hướng con đường đi lên của cách mạng Việt Nam. Nội dung chính là xác định thực dân Pháp xâm lược là kẻ thù chính, trực tiếp và nguy hiểm nhất; đề ra khẩu hiệu “Dân tộc trên hết, Tổ quốc trên hết” và tập trung vào các nhiệm vụ cấp bách: củng cố chính quyền, chống Pháp xâm lược, bài trừ nội phản, và cải thiện đời sống nhân dân.",
    audioKey: "BoiCanh1_Anh2",
  },

  BoiCanh1_Anh3: {
    // Lấy từ LichSuVietNamHienDai.GiaiDoan1_1945_1946.items[2]
    title: "Tổng tuyển cử bầu Quốc hội khóa I (6/1/1946)",
    imageUrl: "/BoiCanh1_Anh3.png",
    description:
      "Ngày 6/1/1946, nhân dân cả nước, bao gồm cả đồng bào Nam Bộ (đi bỏ phiếu dưới làn đạn của Pháp), đã tham gia cuộc Tổng tuyển cử phổ thông đầu phiếu lần đầu tiên. Nội dung chính của sự kiện là bầu ra 333 đại biểu Quốc hội khóa I, củng cố vững chắc địa vị pháp lý của Nhà nước Việt Nam Dân chủ Cộng hòa, và sau đó Quốc hội đã thông qua bản Hiến pháp đầu tiên (Hiến pháp năm 1946).",
    audioKey: "BoiCanh1_Anh3",
  },

  BoiCanh1_Anh4: {
    // Lấy từ LichSuVietNamHienDai.GiaiDoan1_1945_1946.items[3]
    title: "Ký kết Hiệp định Sơ bộ Việt - Pháp (6/3/1946)",
    imageUrl: "/BoiCanh1_Anh4.png",
    description:
      "Ngày 6/3/1946, Chủ tịch Hồ Chí Minh đã ký với đại diện Chính phủ Cộng hòa Pháp Hiệp định Sơ bộ tại Hà Nội. Nội dung chính là Chính phủ Pháp công nhận Việt Nam là một quốc gia tự do (có chính phủ, nghị viện, tài chính và quân đội riêng) nằm trong Liên hiệp Pháp, đổi lại, Việt Nam đồng ý cho 15.000 quân Pháp ra miền Bắc thay thế 20 vạn quân Tưởng rút về nước, với thời hạn rút dần trong 5 năm.",
    audioKey: "BoiCanh1_Anh4",
  },

  BoiCanh1_Anh5: {
    // Lấy từ LichSuVietNamHienDai.GiaiDoan1_1945_1946.items[4]
    title: "Lời kêu gọi Toàn quốc kháng chiến (19/12/1946)",
    imageUrl: "/BoiCanh1_Anh5.png",
    description:
      "Tối ngày 19/12/1946, sau khi thực dân Pháp cự tuyệt thiện chí hòa bình và đưa ra tối hậu thư đòi giải giáp, Chủ tịch Hồ Chí Minh đã phát đi Lời kêu gọi toàn quốc kháng chiến. Nội dung chính là khẳng định quyết tâm sắt đá của nhân dân ta quyết kháng chiến đến cùng: “Chúng ta thà hy sinh tất cả, chứ nhất định không chịu mất nước, nhất định không chịu làm nô lệ”. Từ 20 giờ cùng ngày, quân và dân ta ở Hà Nội cùng các đô thị từ vĩ tuyến 16 trở ra đã đồng loạt nổ súng kháng chiến.",
    audioKey: "BoiCanh1_Anh5",
  },

  // === Giai Đoạn 2: Kháng chiến chống Pháp và can thiệp Mỹ (1947–1954) ===
  BoiCanh2_Anh1: {
    // Lấy từ LichSuVietNamHienDai.GiaiDoan2_1947_1954.items[0]
    title: "Chiến thắng Việt Bắc Thu Đông 1947",
    imageUrl: "/BoiCanh2_Anh1.png",
    description:
      "Chiến dịch Việt Bắc bắt đầu khi quân Pháp huy động khoảng 15.000 quân, hình thành ba mũi tiến công lớn lên căn cứ địa Việt Bắc (ATK) nhằm bắt gọn Chính phủ Hồ Chí Minh. Nội dung chính là quân và dân ta đã tổ chức chiến tranh nhân dân và chiến đấu liên tục 75 ngày đêm, đến 21/12/1947, bẻ gãy tất cả các mũi tiến công của địch, bảo toàn được cơ quan đầu não và căn cứ địa kháng chiến, làm thất bại kế hoạch “đánh nhanh, thắng nhanh” của thực dân Pháp.",
    audioKey: "BoiCanh2_Anh1",
  },

  BoiCanh2_Anh2: {
    // Lấy từ LichSuVietNamHienDai.GiaiDoan2_1947_1954.items[1]
    title: "Mở rộng quan hệ ngoại giao với Khối Xã hội Chủ nghĩa (1950)",
    imageUrl: "/BoiCanh2_Anh2.png",
    description:
      "Đầu năm 1950, Trung Quốc (18/1/1950) và Liên Xô (30/1/1950) cùng các nước dân chủ nhân dân Đông Âu đã lần lượt công nhận và đặt quan hệ ngoại giao với Nhà nước Việt Nam Dân chủ Cộng hòa. Nội dung chính của sự kiện này là phá vỡ thế bao vây cô lập của các thế lực đế quốc, mở ra con đường tiếp nhận viện trợ và sự ủng hộ, giúp đỡ quốc tế, tạo điều kiện thuận lợi để cuộc kháng chiến chuyển sang giai đoạn phát triển cao hơn, có thể chủ động mở các chiến dịch quân sự lớn.",
    audioKey: "BoiCanh2_Anh2",
  },

  BoiCanh2_Anh3: {
    // Lấy từ LichSuVietNamHienDai.GiaiDoan2_1947_1954.items[2]
    title: "Đại hội Đảng lần thứ II (2/1951)",
    imageUrl: "/BoiCanh2_Anh3.png",
    description:
      "Đại hội đại biểu toàn quốc lần thứ II của Đảng họp tại Tuyên Quang từ 11 đến 19/2/1951. Nội dung chính là Đảng quyết định ra hoạt động công khai dưới tên Đảng Lao động Việt Nam. Đại hội đã thông qua Chính cương của Đảng, xác định đường lối cách mạng dân tộc dân chủ nhân dân tiến lên chủ nghĩa xã hội, với nhiệm vụ trước mắt là tiêu diệt thực dân Pháp và đánh bại bọn can thiệp Mỹ, giành thống nhất độc lập hoàn toàn. Hồ Chí Minh được bầu làm Chủ tịch Đảng, Trường Chinh làm Tổng Bí thư.",
    audioKey: "BoiCanh2_Anh3",
  },

  BoiCanh2_Anh4: {
    // Lấy từ LichSuVietNamHienDai.GiaiDoan2_1947_1954.items[3]
    title: "Chiến thắng Điện Biên Phủ (7/5/1954)",
    imageUrl: "/BoiCanh2_Anh4.png",
    description:
      "Chiến dịch Điện Biên Phủ kết thúc vào 17 giờ 30 phút ngày 7/5/1954, khi Quân đội nhân dân Việt Nam đánh chiếm hầm chỉ huy, bắt sống tướng Đờ Cát-tơ-ri, tiêu diệt hoàn toàn tập đoàn cứ điểm. Nội dung chính là chiến thắng vĩ đại này đã đập tan kế hoạch Nava, giáng đòn quyết định vào ý chí xâm lược của thực dân Pháp, làm xoay chuyển cục diện chiến tranh ở Đông Dương.",
    audioKey: "BoiCanh2_Anh4",
  },

  BoiCanh2_Anh5: {
    // Lấy từ LichSuVietNamHienDai.GiaiDoan2_1947_1954.items[4]
    title: "Hiệp định Geneve (21/7/1954)",
    imageUrl: "/BoiCanh2_Anh5.png",
    description:
      "Ngày 21/7/1954, Hiệp định Geneve về Đông Dương được ký kết sau thắng lợi của ta tại Điện Biên Phủ. Nội dung chính là các nước tham dự Hội nghị long trọng cam kết tôn trọng các quyền dân tộc cơ bản: độc lập, chủ quyền, thống nhất và toàn vẹn lãnh thổ của Việt Nam, Lào, Campuchia; chấm dứt chiến tranh, quân Pháp rút khỏi Đông Dương và Việt Nam tạm thời bị chia cắt ở vĩ tuyến 17.",
    audioKey: "BoiCanh2_Anh5",
  },

  // === Giai Đoạn 3: Xây dựng CNXH ở miền Bắc và Kháng chiến chống Mỹ (1954–1975) ===
  BoiCanh3_Anh1: {
    // Lấy từ LichSuVietNamHienDai.GiaiDoan3_1954_1975.items[0]
    title: "Nghị quyết 15 của Trung ương Đảng (1/1959)",
    imageUrl: "/BoiCanh3_Anh1.png",
    description:
      "Trước tình hình Mỹ - Diệm khủng bố dã man (với Luật 10/59), tháng 1/1959, Hội nghị Trung ương lần thứ 15 của Đảng đã ra Nghị quyết về cách mạng miền Nam. Nội dung chính của Nghị quyết là: Khẳng định tiếp tục cách mạng dân tộc dân chủ nhân dân và chuyển cách mạng miền Nam sang giai đoạn sử dụng bạo lực cách mạng, kết hợp chặt chẽ giữa đấu tranh chính trị với đấu tranh vũ trang, tiến tới khởi nghĩa vũ trang giành chính quyền về tay nhân dân.",
    audioKey: "BoiCanh3_Anh1",
  },

  BoiCanh3_Anh2: {
    // Lấy từ LichSuVietNamHienDai.GiaiDoan3_1954_1975.items[1]
    title: "Phong trào Đồng khởi (1960)",
    imageUrl: "/BoiCanh3_Anh2.png",
    description:
      "Phong trào Đồng khởi bắt đầu bùng nổ ngày 17/1/1960 tại Bến Tre, sau đó lan rộng ra khắp các tỉnh. Nội dung chính là quần chúng nhân dân vùng lên đồng loạt khởi nghĩa (đồng khởi), sử dụng vũ khí tự tạo để tự vệ, chống lại khủng bố và làm tan rã cơ cấu chính quyền cơ sở địch ở nhiều vùng nông thôn, lập chính quyền tự quản. Thắng lợi này chuyển cách mạng miền Nam từ thế giữ gìn lực lượng sang thế tiến công chiến lược.",
    audioKey: "BoiCanh3_Anh2",
  },

  BoiCanh3_Anh3: {
    // Lấy từ LichSuVietNamHienDai.GiaiDoan3_1954_1975.items[2]
    title: "Đại hội Đảng lần thứ III (9/1960)",
    imageUrl: "/BoiCanh3_Anh3.png",
    description:
      "Đại hội đại biểu toàn quốc lần thứ III của Đảng họp tại Thủ đô Hà Nội vào tháng 9/1960. Nội dung chính là hoàn chỉnh đường lối chiến lược chung của cách mạng Việt Nam, xác định nhiệm vụ phải thực hiện đồng thời hai chiến lược cách mạng khác nhau ở hai miền: đẩy mạnh cách mạng xã hội chủ nghĩa ở miền Bắc (hậu phương lớn, giữ vai trò quyết định nhất) và tiến hành cách mạng dân tộc dân chủ nhân dân ở miền Nam (tiền tuyến lớn, giữ vai trò quyết định trực tiếp), nhằm mục tiêu chung là giải phóng miền Nam, hòa bình thống nhất Tổ quốc.",
    audioKey: "BoiCanh3_Anh3",
  },

  BoiCanh3_Anh4: {
    // Lấy từ LichSuVietNamHienDai.GiaiDoan3_1954_1975.items[3]
    title: "Tổng tiến công và nổi dậy Tết Mậu Thân 1968",
    imageUrl: "/BoiCanh3_Anh4.png",
    description:
      "Đêm 30 rạng ngày 31/1/1968 (Tết Mậu Thân), quân và dân ta đã đồng loạt tiến công vào các cơ quan đầu não Mỹ - Ngụy trên toàn miền Nam, bao gồm 4/6 thành phố và 37/42 thị xã. Nội dung chính là đòn tiến công chiến lược này đánh thẳng vào ý chí xâm lược của Mỹ, làm phá sản hoàn toàn chiến lược “Chiến tranh cục bộ”, buộc Mỹ phải tuyên bố chấm dứt ném bom miền Bắc và chấp nhận ngồi vào bàn đàm phán tại Paris.",
    audioKey: "BoiCanh3_Anh4",
  },

  BoiCanh3_Anh5: {
    // Lấy từ LichSuVietNamHienDai.GiaiDoan3_1954_1975.items[4]
    title: "Đại thắng Mùa Xuân 1975 (Chiến dịch Hồ Chí Minh)",
    imageUrl: "/BoiCanh3_Anh5.png",
    description:
      "Cuộc Tổng tiến công và nổi dậy Mùa Xuân 1975 diễn ra thần tốc qua ba chiến dịch lớn (Tây Nguyên, Huế-Đà Nẵng), kết thúc bằng Chiến dịch Hồ Chí Minh. Nội dung chính là vào 11 giờ 30 phút, ngày 30/4/1975, lá cờ cách mạng được cắm trên Dinh Độc Lập, đánh dấu sự toàn thắng của cuộc kháng chiến chống Mỹ, giải phóng miền Nam, hoàn toàn thống nhất đất nước, kết thúc 30 năm chiến tranh cách mạng.",
    audioKey: "BoiCanh3_Anh5",
  },
  Center_Anh: {
    title: "Bản Tuyên ngôn Độc lập",
    imageUrl: "/Center_Anh.png",
    description: "Bản Tuyên ngôn Độc lập",
    audioKey: "Center_Anh",
  },
};

export default function Gallery({
  onPaintingClick,
  voiceState,
  voiceControls,
  currentAudioKey,
  setCurrentAudioKey,
}: {
  onPaintingClick: (paintingData: any) => void;
  voiceState?: any;
  voiceControls?: any;
  currentAudioKey?: string | null;
  setCurrentAudioKey?: (key: string | null) => void;
}) {
  const galleryRef = useRef<Mesh>(null);
  const [fallbackAudioState, fallbackAudioControls] = useVoicePlayer();

  // Use passed props or fallback to local state
  const audioState = voiceState || fallbackAudioState;
  const audioControls = voiceControls || fallbackAudioControls;
  const currentKey = currentAudioKey !== undefined ? currentAudioKey : null;
  const setCurrentKey = setCurrentAudioKey || (() => {});

  // Handle proximity-based audio for paintings in 3D space
  const handleProximityEnter = (
    paintingKey: string,
    paintingData: PaintingData
  ) => {
    // Stop current audio if different painting
    if (currentKey && currentKey !== paintingKey && audioState.isPlaying) {
      audioControls.stop();
    }

    // Load and play new audio
    const audioPath = `/audio/${paintingData.audioKey}.mp3`;
    audioControls.loadAudio(audioPath);
    setCurrentKey(paintingKey);
    setTimeout(() => {
      audioControls.play();
    }, 300);
  };

  const handleProximityExit = (paintingKey: string) => {
    // Stop audio when moving away from painting
    if (currentKey === paintingKey && audioState.isPlaying) {
      audioControls.stop();
      setCurrentKey(null);
    }
  };

  return (
    <group ref={galleryRef}>
      {/* Extended Room - Expanded for 5 paintings per wall */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0, 0]}
        receiveShadow
        castShadow
      >
        <planeGeometry args={[40, 36]} />
        <meshStandardMaterial
          color="#5C4033"
          roughness={0.8}
          metalness={0.05}
        />
      </mesh>

      {/* Left wall */}
      <mesh
        position={[-12, 3.5, 0]}
        rotation={[0, Math.PI / 2, 0]}
        receiveShadow
        castShadow
      >
        <planeGeometry args={[36, 7]} />
        <meshStandardMaterial
          color="#E8D5B7"
          roughness={0.85}
          metalness={0.02}
        />
      </mesh>

      {/* Right wall */}
      <mesh
        position={[12, 3.5, 0]}
        rotation={[0, -Math.PI / 2, 0]}
        receiveShadow
        castShadow
      >
        <planeGeometry args={[36, 7]} />
        <meshStandardMaterial
          color="#E8D5B7"
          roughness={0.85}
          metalness={0.02}
        />
      </mesh>

      {/* Back wall (far) */}
      <mesh
        position={[0, 3.5, -18]}
        rotation={[0, 0, 0]}
        receiveShadow
        castShadow
      >
        <planeGeometry args={[40, 7]} />
        <meshStandardMaterial
          color="#E8D5B7"
          roughness={0.85}
          metalness={0.02}
        />
      </mesh>

      {/* Front wall (entrance) */}
      <mesh
        position={[0, 3.5, 18]}
        rotation={[0, Math.PI, 0]}
        receiveShadow
        castShadow
      >
        <planeGeometry args={[40, 7]} />
        <meshStandardMaterial
          color="#E8D5B7"
          roughness={0.85}
          metalness={0.02}
        />
      </mesh>

      {/* Ceiling */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 5, 0]} receiveShadow>
        <planeGeometry args={[40, 36]} />
        <meshStandardMaterial
          color="#F5E6D3"
          roughness={0.7}
          metalness={0.02}
          emissive="#FFF8E7"
          emissiveIntensity={0.1}
        />
      </mesh>

      {/* Center bronze drum (Trống Đồng) - Vietnamese cultural symbol with rotation animation */}
      <BronzeDrum position={[0, 0.5, -12]} />

      {/* Artillery Cannon - Early 1900s military artifact */}
      <ArtilleryCannon position={[-5, 0, 0]} />

      {/* MiG-21 Fighter - Vietnamese Air Force historical aircraft */}
      <MiG21Fighter position={[3, 0.5, 4]} />

      {/* Enhanced Lighting for 40x36 room */}
      {/* Main directional light from top center for even coverage */}
      <directionalLight
        position={[0, 15, 0]}
        intensity={1.2}
        color="#FFF5E6"
        castShadow
        shadow-mapSize={[4096, 4096]}
        shadow-camera-far={30}
        shadow-camera-left={-22}
        shadow-camera-right={22}
        shadow-camera-top={20}
        shadow-camera-bottom={-20}
        shadow-bias={-0.00005}
        shadow-normalBias={0.02}
      />

      {/* Secondary directional light for fill */}
      <directionalLight
        position={[-8, 8, 8]}
        intensity={0.5}
        color="#FFEFD5"
        castShadow={false}
      />

      {/* Spotlight grid for even illumination across expanded room */}
      {/* Left wall lights */}
      <spotLight
        position={[-10, 4.5, 12]}
        intensity={60}
        color="#FFD700"
        angle={Math.PI / 5.5}
        penumbra={0.5}
        distance={12}
        castShadow
        shadow-mapSize={[512, 512]}
        shadow-bias={-0.0001}
      />
      <spotLight
        position={[-10, 4.5, 0]}
        intensity={60}
        color="#FFD700"
        angle={Math.PI / 5.5}
        penumbra={0.5}
        distance={12}
        castShadow
        shadow-mapSize={[512, 512]}
        shadow-bias={-0.0001}
      />
      <spotLight
        position={[-10, 4.5, -12]}
        intensity={60}
        color="#FFD700"
        angle={Math.PI / 5.5}
        penumbra={0.5}
        distance={12}
        castShadow
        shadow-mapSize={[512, 512]}
        shadow-bias={-0.0001}
      />

      {/* Right wall lights */}
      <spotLight
        position={[10, 4.5, 12]}
        intensity={60}
        color="#FFD700"
        angle={Math.PI / 5.5}
        penumbra={0.5}
        distance={12}
        castShadow
        shadow-mapSize={[512, 512]}
        shadow-bias={-0.0001}
      />
      <spotLight
        position={[10, 4.5, 0]}
        intensity={60}
        color="#FFD700"
        angle={Math.PI / 5.5}
        penumbra={0.5}
        distance={12}
        castShadow
        shadow-mapSize={[512, 512]}
        shadow-bias={-0.0001}
      />
      <spotLight
        position={[10, 4.5, -12]}
        intensity={60}
        color="#FFD700"
        angle={Math.PI / 5.5}
        penumbra={0.5}
        distance={12}
        castShadow
        shadow-mapSize={[512, 512]}
        shadow-bias={-0.0001}
      />

      {/* Back wall center spotlight */}
      <spotLight
        position={[0, 4.5, -14]}
        intensity={80}
        color="#FFD700"
        angle={Math.PI / 4.5}
        penumbra={0.4}
        distance={15}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0001}
      />

      {/* Front wall lights */}
      <spotLight
        position={[-8, 4.5, 14]}
        intensity={60}
        color="#FFD700"
        angle={Math.PI / 5.5}
        penumbra={0.5}
        distance={12}
        castShadow
        shadow-mapSize={[512, 512]}
        shadow-bias={-0.0001}
      />
      <spotLight
        position={[8, 4.5, 14]}
        intensity={60}
        color="#FFD700"
        angle={Math.PI / 5.5}
        penumbra={0.5}
        distance={12}
        castShadow
        shadow-mapSize={[1024, 1024]}
      />

      {/* Center ceiling lights for general illumination */}
      <pointLight
        position={[0, 4.8, 8]}
        intensity={40}
        color="#FFF8DC"
        distance={20}
        decay={1.5}
      />
      <pointLight
        position={[0, 4.8, -8]}
        intensity={40}
        color="#FFF8DC"
        distance={20}
        decay={1.5}
      />

      <ambientLight intensity={0.35} color="#FFE4B5" />

      {/* Left wall paintings - BoiCanh3_Anh1 to BoiCanh3_Anh5 */}
      <OrnateFrame
        position={[-12, 2.5, 12]}
        rotation={[0, Math.PI / 2, 0]}
        title={paintingDescriptions["BoiCanh3_Anh1"].title}
        imageUrl={paintingDescriptions["BoiCanh3_Anh1"].imageUrl}
        size={[1.8, 1.4]}
        paintingData={paintingDescriptions["BoiCanh3_Anh1"]}
        onPaintingClick={onPaintingClick}
      />
      <ProximityAudioTrigger
        position={[-12, 2.5, 12]}
        paintingKey="BoiCanh3_Anh1"
        paintingData={paintingDescriptions["BoiCanh3_Anh1"]}
        triggerDistance={5}
        onProximityEnter={handleProximityEnter}
        onProximityExit={handleProximityExit}
        isCurrentlyPlaying={
          currentKey === "BoiCanh3_Anh1" && audioState.isPlaying
        }
      />

      <OrnateFrame
        position={[-12, 2.5, 6]}
        rotation={[0, Math.PI / 2, 0]}
        title={paintingDescriptions["BoiCanh3_Anh2"].title}
        imageUrl={paintingDescriptions["BoiCanh3_Anh2"].imageUrl}
        size={[1.6, 2]}
        paintingData={paintingDescriptions["BoiCanh3_Anh2"]}
        onPaintingClick={onPaintingClick}
      />
      <ProximityAudioTrigger
        position={[-12, 2.5, 6]}
        paintingKey="BoiCanh3_Anh2"
        paintingData={paintingDescriptions["BoiCanh3_Anh2"]}
        triggerDistance={5}
        onProximityEnter={handleProximityEnter}
        onProximityExit={handleProximityExit}
        isCurrentlyPlaying={
          currentKey === "BoiCanh3_Anh2" && audioState.isPlaying
        }
      />

      <OrnateFrame
        position={[-12, 2.5, 0]}
        rotation={[0, Math.PI / 2, 0]}
        title={paintingDescriptions["BoiCanh3_Anh3"].title}
        imageUrl={paintingDescriptions["BoiCanh3_Anh3"].imageUrl}
        size={[2.2, 1.6]}
        paintingData={paintingDescriptions["BoiCanh3_Anh3"]}
        onPaintingClick={onPaintingClick}
      />
      <ProximityAudioTrigger
        position={[-12, 2.5, 0]}
        paintingKey="BoiCanh3_Anh3"
        paintingData={paintingDescriptions["BoiCanh3_Anh3"]}
        triggerDistance={5}
        onProximityEnter={handleProximityEnter}
        onProximityExit={handleProximityExit}
        isCurrentlyPlaying={
          currentKey === "BoiCanh3_Anh3" && audioState.isPlaying
        }
      />

      <OrnateFrame
        position={[-12, 2.5, -6]}
        rotation={[0, Math.PI / 2, 0]}
        title={paintingDescriptions["BoiCanh3_Anh4"].title}
        imageUrl={paintingDescriptions["BoiCanh3_Anh4"].imageUrl}
        size={[1.8, 1.4]}
        paintingData={paintingDescriptions["BoiCanh3_Anh4"]}
        onPaintingClick={onPaintingClick}
      />
      <ProximityAudioTrigger
        position={[-12, 2.5, -6]}
        paintingKey="BoiCanh3_Anh4"
        paintingData={paintingDescriptions["BoiCanh3_Anh4"]}
        triggerDistance={5}
        onProximityEnter={handleProximityEnter}
        onProximityExit={handleProximityExit}
        isCurrentlyPlaying={
          currentKey === "BoiCanh3_Anh4" && audioState.isPlaying
        }
      />

      <OrnateFrame
        position={[-12, 2.5, -12]}
        rotation={[0, Math.PI / 2, 0]}
        title={paintingDescriptions["BoiCanh3_Anh5"].title}
        imageUrl={paintingDescriptions["BoiCanh3_Anh5"].imageUrl}
        size={[1.6, 2]}
        paintingData={paintingDescriptions["BoiCanh3_Anh5"]}
        onPaintingClick={onPaintingClick}
      />
      <ProximityAudioTrigger
        position={[-12, 2.5, -12]}
        paintingKey="BoiCanh3_Anh5"
        paintingData={paintingDescriptions["BoiCanh3_Anh5"]}
        triggerDistance={5}
        onProximityEnter={handleProximityEnter}
        onProximityExit={handleProximityExit}
        isCurrentlyPlaying={
          currentKey === "BoiCanh3_Anh5" && audioState.isPlaying
        }
      />

      {/* Right wall paintings - BoiCanh1_Anh1 to BoiCanh1_Anh5 */}
      <OrnateFrame
        position={[12, 2.5, 12]}
        rotation={[0, -Math.PI / 2, 0]}
        title={paintingDescriptions["BoiCanh1_Anh1"].title}
        imageUrl={paintingDescriptions["BoiCanh1_Anh1"].imageUrl}
        size={[1.8, 1.4]}
        paintingData={paintingDescriptions["BoiCanh1_Anh1"]}
        onPaintingClick={onPaintingClick}
      />
      <ProximityAudioTrigger
        position={[12, 2.5, 12]}
        paintingKey="BoiCanh1_Anh1"
        paintingData={paintingDescriptions["BoiCanh1_Anh1"]}
        triggerDistance={5}
        onProximityEnter={handleProximityEnter}
        onProximityExit={handleProximityExit}
        isCurrentlyPlaying={
          currentKey === "BoiCanh1_Anh1" && audioState.isPlaying
        }
      />

      <OrnateFrame
        position={[12, 2.5, 6]}
        rotation={[0, -Math.PI / 2, 0]}
        title={paintingDescriptions["BoiCanh1_Anh2"].title}
        imageUrl={paintingDescriptions["BoiCanh1_Anh2"].imageUrl}
        size={[1.6, 2]}
        paintingData={paintingDescriptions["BoiCanh1_Anh2"]}
        onPaintingClick={onPaintingClick}
      />
      <ProximityAudioTrigger
        position={[12, 2.5, 6]}
        paintingKey="BoiCanh1_Anh2"
        paintingData={paintingDescriptions["BoiCanh1_Anh2"]}
        triggerDistance={5}
        onProximityEnter={handleProximityEnter}
        onProximityExit={handleProximityExit}
        isCurrentlyPlaying={
          currentKey === "BoiCanh1_Anh2" && audioState.isPlaying
        }
      />

      <OrnateFrame
        position={[12, 2.5, 0]}
        rotation={[0, -Math.PI / 2, 0]}
        title={paintingDescriptions["BoiCanh1_Anh3"].title}
        imageUrl={paintingDescriptions["BoiCanh1_Anh3"].imageUrl}
        size={[2.2, 1.6]}
        paintingData={paintingDescriptions["BoiCanh1_Anh3"]}
        onPaintingClick={onPaintingClick}
      />
      <ProximityAudioTrigger
        position={[12, 2.5, 0]}
        paintingKey="BoiCanh1_Anh3"
        paintingData={paintingDescriptions["BoiCanh1_Anh3"]}
        triggerDistance={5}
        onProximityEnter={handleProximityEnter}
        onProximityExit={handleProximityExit}
        isCurrentlyPlaying={
          currentKey === "BoiCanh1_Anh3" && audioState.isPlaying
        }
      />

      <OrnateFrame
        position={[12, 2.5, -6]}
        rotation={[0, -Math.PI / 2, 0]}
        title={paintingDescriptions["BoiCanh1_Anh4"].title}
        imageUrl={paintingDescriptions["BoiCanh1_Anh4"].imageUrl}
        size={[1.8, 1.4]}
        paintingData={paintingDescriptions["BoiCanh1_Anh4"]}
        onPaintingClick={onPaintingClick}
      />
      <ProximityAudioTrigger
        position={[12, 2.5, -6]}
        paintingKey="BoiCanh1_Anh4"
        paintingData={paintingDescriptions["BoiCanh1_Anh4"]}
        triggerDistance={5}
        onProximityEnter={handleProximityEnter}
        onProximityExit={handleProximityExit}
        isCurrentlyPlaying={
          currentKey === "BoiCanh1_Anh4" && audioState.isPlaying
        }
      />

      <OrnateFrame
        position={[12, 2.5, -12]}
        rotation={[0, -Math.PI / 2, 0]}
        title={paintingDescriptions["BoiCanh1_Anh5"].title}
        imageUrl={paintingDescriptions["BoiCanh1_Anh5"].imageUrl}
        size={[1.6, 2]}
        paintingData={paintingDescriptions["BoiCanh1_Anh5"]}
        onPaintingClick={onPaintingClick}
      />
      <ProximityAudioTrigger
        position={[12, 2.5, -12]}
        paintingKey="BoiCanh1_Anh5"
        paintingData={paintingDescriptions["BoiCanh1_Anh5"]}
        triggerDistance={5}
        onProximityEnter={handleProximityEnter}
        onProximityExit={handleProximityExit}
        isCurrentlyPlaying={
          currentKey === "BoiCanh1_Anh5" && audioState.isPlaying
        }
      />
      {/* Back wall - 1 large center painting */}
      <OrnateFrame
        position={[0, 2.5, -17.7]}
        rotation={[0, 0, 0]}
        title={paintingDescriptions["Center_Anh"].title}
        imageUrl={paintingDescriptions["Center_Anh"].imageUrl}
        size={[5, 3]}
        paintingData={paintingDescriptions["Center_Anh"]}
        onPaintingClick={onPaintingClick}
      />
      <ProximityAudioTrigger
        position={[0, 2.5, -17.7]}
        paintingKey="Center_Anh"
        paintingData={paintingDescriptions["Center_Anh"]}
        triggerDistance={5}
        onProximityEnter={handleProximityEnter}
        onProximityExit={handleProximityExit}
        isCurrentlyPlaying={currentKey === "Center_Anh" && audioState.isPlaying}
      />

      {/* Front wall paintings - BoiCanh2_Anh1 to BoiCanh2_Anh5 */}
      <OrnateFrame
        position={[-10, 2.5, 17.7]}
        rotation={[0, Math.PI, 0]}
        title={paintingDescriptions["BoiCanh2_Anh5"].title}
        imageUrl={paintingDescriptions["BoiCanh2_Anh5"].imageUrl}
        size={[1.8, 1.8]}
        paintingData={paintingDescriptions["BoiCanh2_Anh5"]}
        onPaintingClick={onPaintingClick}
      />
      <ProximityAudioTrigger
        position={[-10, 2.5, 17.7]}
        paintingKey="BoiCanh2_Anh5"
        paintingData={paintingDescriptions["BoiCanh2_Anh5"]}
        triggerDistance={5}
        onProximityEnter={handleProximityEnter}
        onProximityExit={handleProximityExit}
        isCurrentlyPlaying={
          currentKey === "BoiCanh2_Anh5" && audioState.isPlaying
        }
      />

      <OrnateFrame
        position={[-5, 2.5, 17.7]}
        rotation={[0, Math.PI, 0]}
        title={paintingDescriptions["BoiCanh2_Anh4"].title}
        imageUrl={paintingDescriptions["BoiCanh2_Anh4"].imageUrl}
        size={[1.6, 2]}
        paintingData={paintingDescriptions["BoiCanh2_Anh4"]}
        onPaintingClick={onPaintingClick}
      />
      <ProximityAudioTrigger
        position={[-5, 2.5, 17.7]}
        paintingKey="BoiCanh2_Anh4"
        paintingData={paintingDescriptions["BoiCanh2_Anh4"]}
        triggerDistance={5}
        onProximityEnter={handleProximityEnter}
        onProximityExit={handleProximityExit}
        isCurrentlyPlaying={
          currentKey === "BoiCanh2_Anh4" && audioState.isPlaying
        }
      />

      <OrnateFrame
        position={[0, 2.5, 17.7]}
        rotation={[0, Math.PI, 0]}
        title={paintingDescriptions["BoiCanh2_Anh3"].title}
        imageUrl={paintingDescriptions["BoiCanh2_Anh3"].imageUrl}
        size={[2.2, 1.6]}
        paintingData={paintingDescriptions["BoiCanh2_Anh3"]}
        onPaintingClick={onPaintingClick}
      />
      <ProximityAudioTrigger
        position={[0, 2.5, 17.7]}
        paintingKey="BoiCanh2_Anh3"
        paintingData={paintingDescriptions["BoiCanh2_Anh3"]}
        triggerDistance={5}
        onProximityEnter={handleProximityEnter}
        onProximityExit={handleProximityExit}
        isCurrentlyPlaying={
          currentKey === "BoiCanh2_Anh3" && audioState.isPlaying
        }
      />

      <OrnateFrame
        position={[5, 2.5, 17.7]}
        rotation={[0, Math.PI, 0]}
        title={paintingDescriptions["BoiCanh2_Anh2"].title}
        imageUrl={paintingDescriptions["BoiCanh2_Anh2"].imageUrl}
        size={[1.8, 1.8]}
        paintingData={paintingDescriptions["BoiCanh2_Anh2"]}
        onPaintingClick={onPaintingClick}
      />
      <ProximityAudioTrigger
        position={[5, 2.5, 17.7]}
        paintingKey="BoiCanh2_Anh2"
        paintingData={paintingDescriptions["BoiCanh2_Anh2"]}
        triggerDistance={5}
        onProximityEnter={handleProximityEnter}
        onProximityExit={handleProximityExit}
        isCurrentlyPlaying={
          currentKey === "BoiCanh2_Anh2" && audioState.isPlaying
        }
      />

      <OrnateFrame
        position={[10, 2.5, 17.7]}
        rotation={[0, Math.PI, 0]}
        title={paintingDescriptions["BoiCanh2_Anh1"].title}
        imageUrl={paintingDescriptions["BoiCanh2_Anh1"].imageUrl}
        size={[1.6, 2]}
        paintingData={paintingDescriptions["BoiCanh2_Anh1"]}
        onPaintingClick={onPaintingClick}
      />
      <ProximityAudioTrigger
        position={[10, 2.5, 17.7]}
        paintingKey="BoiCanh2_Anh1"
        paintingData={paintingDescriptions["BoiCanh2_Anh1"]}
        triggerDistance={5}
        onProximityEnter={handleProximityEnter}
        onProximityExit={handleProximityExit}
        isCurrentlyPlaying={
          currentKey === "BoiCanh2_Anh1" && audioState.isPlaying
        }
      />
    </group>
  );
}
