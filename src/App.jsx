import { Wheel } from "react-custom-roulette-r19";
import { useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { RotateCw, Sparkles } from "lucide-react";

const data = [
  { option: "อเมริกาโน่" },
  { option: "อเมริกาโน่ส้ม" },
  { option: "Black Coffee" },
  { option: "Black Honey" },
  { option: "Black Lemon" },
  { option: "คาปูชิโน่" },
  { option: "ลาเต้" },
  { option: "มอคค่า" },
  { option: "ลาเต้มะพร้าว" },
  { option: "อเมริกาโน่พีช" },
  { option: "อเมริกาโน่มะพร้าว" },
  { option: "อเมริกาโน่ลิ้นจี่" },
  { option: "เอสเพรสโซ่" },
  { option: "ชาพีช" },
  { option: "ชาน้ำผึ้งมะนาว" },
  { option: "ชาเขียว" },
  { option: "ชาเขียวน้ำผึ้งมะนาว" },
  { option: "ชาไทย" },
  { option: "นมสด" },
  { option: "นมสดคาราเมล" },
  { option: "โกโก้" },
  { option: "โกโก้มะพร้าว" },
  { option: "มัทฉะน้ำผึ้งมะนาว" },
  { option: "มัทฉะพีช" },
  { option: "มัทฉะมะพร้าวนม" },
  { option: "มัทฉะลาเต้" },
  { option: "มัทฉะส้ม" },
  { option: "มัทฉะใสมะพร้าว" },
  { option: "คาราเมลลาเต้" },
];

// 🎨 สีเยอะ + สดขึ้น
const generateColors = (total) => {
  return Array.from({ length: total }, (_, i) => {
    const hue = Math.floor((360 / total) * i); // กระจายสีรอบวง
    return `hsl(${hue}, 70%, 55%)`;
  });
};

const colors = generateColors(data.length);

export default function App() {
  const [mustSpin, setMustSpin] = useState(false);
  const [prizeNumber, setPrizeNumber] = useState(0);
  const [toastId, setToastId] = useState(null);

  const handleSpin = () => {
    // ❗ ลบ toast เก่าก่อน
    if (toastId) {
      toast.dismiss(toastId);
    }

    const random = Math.floor(Math.random() * data.length);
    setPrizeNumber(random);
    setMustSpin(true);
  };

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center 
    bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 text-white p-4"
    >
      {/* 👉 Toast มุมขวาบน */}
      <Toaster position="top-right" />

      <h1 className="text-3xl font-bold mb-6 tracking-wide">
        ☕ Wan Mai Cafe Somdet
      </h1>

      <div
        className="bg-white/5 backdrop-blur-xl rounded-3xl shadow-2xl 
      p-6 border border-white/10"
      >
        {/* <Wheel
          mustStartSpinning={mustSpin}
          prizeNumber={prizeNumber}
          data={data}
          backgroundColors={colors}
          textColors={["#ffffff"]}
          outerBorderColor="#ffffff33"
          outerBorderWidth={6}
          innerBorderColor="#ffffff22"
          radiusLineColor="#ffffff22"
          radiusLineWidth={2}
          fontSize={14}
          onStopSpinning={() => {
            setMustSpin(false);

            // ❗ Toast ค้าง (duration: Infinity)
            const id = toast.success(`🎉 คุณได้: ${data[prizeNumber].option}`, {
              duration: Infinity,
              style: {
                background: "#0f172a",
                color: "#fff",
                borderRadius: "12px",
              },
            });

            setToastId(id);
          }}
        /> */}
        <div className="relative flex items-center justify-center">
          {/* 🎡 วงล้อ */}
          <Wheel
            mustStartSpinning={mustSpin}
            prizeNumber={prizeNumber}
            data={data}
            backgroundColors={colors}
            textColors={["#ffffff"]}
            outerBorderColor="#ffffff33"
            outerBorderWidth={6}
            innerBorderColor="#ffffff22"
            radiusLineColor="#ffffff22"
            radiusLineWidth={2}
            fontSize={14}
            onStopSpinning={() => {
              setMustSpin(false);

              const id = toast.success(
                `🎉 คุณได้: ${data[prizeNumber].option}`,
                {
                  duration: Infinity,
                  style: {
                    background: "#0f172a",
                    color: "#fff",
                    borderRadius: "12px",
                  },
                },
              );

              setToastId(id);
            }}
          />

          {/* 🔵 โลโก้ตรงกลาง */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div
              className="w-24 h-24 rounded-full 
      bg-white/10 backdrop-blur-xl 
      border border-white/20 
      shadow-[0_0_20px_rgba(59,130,246,0.6)]
      flex items-center justify-center"
            >
              <img
                src="/logo.png"
                alt="logo"
                className="w-16 h-16 object-contain drop-shadow-lg"
              />
            </div>
          </div>
        </div>

        <button
          onClick={handleSpin}
          disabled={mustSpin}
          className={`mt-6 w-full py-3 rounded-xl text-lg font-semibold flex items-center justify-center gap-2
  ${
    mustSpin
      ? "bg-gray-500 cursor-not-allowed"
      : "bg-linear-to-r from-blue-600 to-blue-500 hover:scale-105"
  }
  transition-all duration-300 shadow-lg`}
        >
          {mustSpin ? (
            <>
              <RotateCw className="w-5 h-5 animate-spin" />
              กำลังหมุน...
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5 group-hover:rotate-12 transition" />
              หมุนวงล้อ
            </>
          )}
        </button>
      </div>

      <p className="mt-8 text-center text-sm text-slate-400">
        © 2026{" "}
        <span className="font-semibold bg-linear-to-r from-orange-400 to-pink-500 bg-clip-text text-transparent">
          Wan Mai Cafe
        </span>{" "}
        • Powered by{" "}
        <span className="font-medium text-green-400 hover:text-green-300 transition">
          ต้นไม้ 🍀
        </span>
      </p>
    </div>
  );
}
