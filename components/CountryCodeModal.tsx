import React, { useMemo, useState } from "react";
import {
  FlatList,
  Modal,
  Pressable,
  Text,
  TextInput,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export type CountryItem = {
  name: string;
  code: string;
  dial_code: string;
  flag: string;
};

const COUNTRIES: CountryItem[] = [
  { name: "Nigeria", code: "NG", dial_code: "+234", flag: "🇳🇬" },
  { name: "Ghana", code: "GH", dial_code: "+233", flag: "🇬🇭" },
  { name: "United States", code: "US", dial_code: "+1", flag: "🇺🇸" },
  { name: "United Kingdom", code: "GB", dial_code: "+44", flag: "🇬🇧" },
  { name: "Canada", code: "CA", dial_code: "+1", flag: "🇨🇦" },
  { name: "South Africa", code: "ZA", dial_code: "+27", flag: "🇿🇦" },
  { name: "Kenya", code: "KE", dial_code: "+254", flag: "🇰🇪" },
  { name: "France", code: "FR", dial_code: "+33", flag: "🇫🇷" },
  { name: "Germany", code: "DE", dial_code: "+49", flag: "🇩🇪" },
];

type Props = {
  openRef: React.MutableRefObject<(() => void) | null>;
  onSelect: (item: CountryItem) => void;
};

export default function CountryCodeModal({ openRef, onSelect }: Props) {
  const [visible, setVisible] = useState(false);
  const [q, setQ] = useState("");

  const open = () => setVisible(true);
  const close = () => {
    setVisible(false);
    setQ("");
  };

  openRef.current = open;

  const filtered = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (!t) return COUNTRIES;
    return COUNTRIES.filter((c) => {
      return (
        c.name.toLowerCase().includes(t) ||
        c.dial_code.includes(t) ||
        c.code.toLowerCase().includes(t)
      );
    });
  }, [q]);

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={close}
    >
      {/* Backdrop */}
      <Pressable
        onPress={close}
        className="flex-1 bg-black/40 justify-end"
      >
        {/* Sheet */}
        <Pressable
          onPress={() => {}}
          className="bg-white rounded-t-[28px] px-4 pt-3 pb-6"
        >
          {/* Header */}
          <View className="flex-row items-center justify-between">
            <View className="w-10" />
            <Text style={{ fontFamily: "Satoshi-Bold" }} className="text-[16px]">
              Select country code
            </Text>
            <Pressable
              onPress={close}
              className="h-10 w-10 rounded-full bg-neutral-100 items-center justify-center"
            >
              <Ionicons name="close" size={18} />
            </Pressable>
          </View>

          {/* Search */}
          <View className="mt-3 h-12 rounded-2xl bg-neutral-100 px-4 flex-row items-center">
            <Ionicons name="search" size={18} color="#666" />
            <TextInput
              value={q}
              onChangeText={setQ}
              placeholder="Search country or code"
              placeholderTextColor="#9CA3AF"
              className="flex-1 ml-2"
              style={{ fontFamily: "Satoshi-Regular" }}
            />
          </View>

          {/* List */}
          <FlatList
            data={filtered}
            keyExtractor={(item: CountryItem) => item.code}
            contentContainerStyle={{ paddingTop: 12, paddingBottom: 10 }}
            ItemSeparatorComponent={() => <View className="h-px bg-neutral-200" />}
            renderItem={({ item }: { item: CountryItem }) => (
              <Pressable
                onPress={() => {
                  onSelect(item);
                  close();
                }}
                className="py-4 flex-row items-center justify-between"
              >
                <View className="flex-row items-center gap-3">
                  <Text className="text-xl">{item.flag}</Text>
                  <View>
                    <Text style={{ fontFamily: "Satoshi-Medium" }} className="text-[15px]">
                      {item.name}
                    </Text>
                    <Text style={{ fontFamily: "Satoshi-Regular" }} className="text-xs text-neutral-500">
                      {item.code}
                    </Text>
                  </View>
                </View>

                <Text style={{ fontFamily: "Satoshi-Bold" }} className="text-[15px]">
                  {item.dial_code}
                </Text>
              </Pressable>
            )}
          />
        </Pressable>
      </Pressable>
    </Modal>
  );
}
