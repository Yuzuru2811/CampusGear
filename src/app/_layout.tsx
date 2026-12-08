import { Stack } from "expo-router";
import { BorrowProvider } from "@/features/borrow/BorrowContext";

export default function RootLayout() {
  return (
    <BorrowProvider>
      <Stack
        screenOptions={{
          title: "CampusGear",
          headerTransparent: false,
          headerStyle: {
            backgroundColor: "#ECFDF5",
          },
          headerTintColor: "#0F766E",
        }}
      >
        <Stack.Screen
          name="index"
          options={{ title: "CampusGear" }}
        />

        <Stack.Screen
          name="slip"
          options={{ title: "Phiếu mượn" }}
        />
        <Stack.Screen
          name="result"
          options={{ title: "Kết quả mượn thiết bị" }}
        />
        <Stack.Screen
          name="equipment"
          options={{ title: "Chi tiết thiết bị" }}
        />
      </Stack>
    </BorrowProvider>
  );
}
