import { useEffect, useRef, useState } from "react";
import { TouchableOpacity, Text, StyleSheet, View } from "react-native";

const StopWatch = () => {
  const [minute, setMinute] = useState(0);
  const [second, setSecond] = useState(0);
  const [centiSecound, setCentiSecond] = useState(0);

  const intervalRef = useRef(null);

  const start = () => {
    if (intervalRef.current !== null) return;

    intervalRef.current = setInterval(() => {
      setCentiSecond((prev) => {
        if (prev === 99) {
          setSecond((s) => {
            if (s === 59) {
              setMinute((m) => m + 1);
              return 0;
            }
            return s + 1;
          });
          return 0;
        }

        return prev + 1;
      });
    }, 10);
  };

  const pause = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
  };

  const end = () => {
    pause();
    setMinute(0);
    setSecond(0);
    setCentiSecond(0);
  };

  useEffect(() => {
    return () => clearInterval(intervalRef.current);
  }, []);

  return (
    <>
      <Text style={styles.timer}>
        {String(minute).padStart(2, "0")} : {String(second).padStart(2, "0")} .{" "}
        {String(centiSecound).padStart(2, "0")}
      </Text>

      <View style={styles.container}>
        <TouchableOpacity onPress={start} style={styles.button}>
          <Text>Start</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={pause} style={styles.buttonPause}>
          <Text>Pause</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={end} style={styles.buttonEnd}>
          <Text>End</Text>
        </TouchableOpacity>
      </View>
    </>
  );
};

export default StopWatch;

const styles = StyleSheet.create({
  timer: {
    fontSize: 40,
    textAlign: "center",
    marginTop: 50,
  },
  container: {
    flex: 1,
    width: "100%",
    backgroundColor: "#ffffff",
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 10,
  },
  button: {
    width: 100,
    backgroundColor: "green",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonPause: {
    width: 100,
    backgroundColor: "#315789",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonEnd: {
    width: 100,
    backgroundColor: "#50555c",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: "center",
  },
});
