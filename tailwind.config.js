export default {
  content: ["*"],
  theme: {
    extend: {
      keyframes: {
        shift: {
          "0%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
          "100%": { backgroundPosition: "0% 50%" },
        },
        floaty: {
          "0%": { transform: "translateY(0) scale(1)" },
          "50%": { transform: "translateY(-24px) scale(1.05)" },
          "100%": { transform: "translateY(0) scale(1)" },
        },
      },
      animation: {
        gradient: "shift 10s linear infinite",
        floaty: "floaty 8s ease-in-out infinite",
      },
    },
  },
};
