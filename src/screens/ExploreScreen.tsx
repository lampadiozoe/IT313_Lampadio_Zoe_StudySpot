import React, { useCallback, useState } from "react";
import {
  View,
  Text,
  TextInput,
  SectionList,
  RefreshControl,
  ActivityIndicator,
  StyleSheet,
  useWindowDimensions,
} from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { ExploreNavProps } from "../navigation/types";
import { StudySpace } from "../types";
import { spaces } from "../data/spaces";
import { NAVY, hasOpenSlot } from "../utils/occupancy";
import FilterChip from "../components/FilterChip";
import SpaceCard from "../components/SpaceCard";

type Props = ExploreNavProps & {
  favorites: string[];
  onToggleFavorite: (spaceId: string) => void;
};

type Filter = "All" | "Quiet" | "Group" | "Open now";
type SpaceSection = { title: string; data: StudySpace[][] };

const FILTERS: Filter[] = ["All", "Quiet", "Group", "Open now"];

function formatTime(date: Date): string {
  return date.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
}

function buildSections(list: StudySpace[], columns: number): SpaceSection[] {
  const byBuilding: Record<string, StudySpace[]> = {};
  const order: string[] = [];
  list.forEach((space) => {
    if (!byBuilding[space.building]) {
      byBuilding[space.building] = [];
      order.push(space.building);
    }
    byBuilding[space.building].push(space);
  });

  return order.map((building) => {
    const items = byBuilding[building];
    const rows: StudySpace[][] = [];
    for (let i = 0; i < items.length; i += columns) {
      rows.push(items.slice(i, i + columns));
    }
    return { title: building, data: rows };
  });
}

export default function ExploreScreen({
  navigation,
  favorites,
  onToggleFavorite,
}: Props) {
  const { width } = useWindowDimensions();
  const columns = width >= 600 ? 2 : 1;

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<Filter>("All");
  const [refreshing, setRefreshing] = useState(false);
  const [lastRefreshed, setLastRefreshed] = useState(new Date());

  useFocusEffect(
    useCallback(() => {
      setLastRefreshed(new Date());
    }, [])
  );

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setLastRefreshed(new Date());
      setRefreshing(false);
    }, 800);
  };

  const query = search.trim().toLowerCase();
  const filtered = spaces.filter((space) => {
    const matchesSearch =
      query === "" ||
      space.name.toLowerCase().includes(query) ||
      space.building.toLowerCase().includes(query);
    const matchesFilter =
      filter === "All" ||
      (filter === "Open now" ? hasOpenSlot(space) : space.type === filter);
    return matchesSearch && matchesFilter;
  });

  const sections = buildSections(filtered, columns);

  return (
    <View style={styles.container}>
      <View style={styles.top}>
        <TextInput
          style={styles.search}
          placeholder="Search spaces or buildings..."
          value={search}
          onChangeText={setSearch}
        />
        <View style={styles.chips}>
          {FILTERS.map((name) => (
            <FilterChip
              key={name}
              label={name}
              active={filter === name}
              onPress={() => setFilter(name)}
            />
          ))}
        </View>
      </View>

      <SectionList<StudySpace[], SpaceSection>
        sections={sections}
        keyExtractor={(row) => row.map((space) => space.id).join("-")}
        stickySectionHeadersEnabled={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            colors={[NAVY]}
          />
        }
        renderSectionHeader={({ section }) => (
          <Text style={styles.sectionHeader}>
            {section.title.toUpperCase()}
          </Text>
        )}
        renderItem={({ item: row }) => (
          <View style={styles.row}>
            {row.map((space) => (
              <SpaceCard
                key={space.id}
                space={space}
                isFavorite={favorites.includes(space.id)}
                onPress={() =>
                  navigation.navigate("SpaceDetails", { spaceId: space.id })
                }
                onToggleFavorite={() => onToggleFavorite(space.id)}
              />
            ))}
            {row.length < columns && <View style={styles.filler} />}
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>No spaces match your search.</Text>
        }
        ListFooterComponent={
          <View style={styles.footer}>
            {refreshing && <ActivityIndicator color={NAVY} />}
            <Text style={styles.footerText}>
              Last refreshed {formatTime(lastRefreshed)} · pull down to refresh
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F2F2F7" },
  top: { padding: 12, backgroundColor: "#FFFFFF" },
  search: {
    backgroundColor: "#EDEDF3",
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
    fontSize: 14,
  },
  chips: { flexDirection: "row", flexWrap: "wrap", marginTop: 10 },
  listContent: { paddingHorizontal: 6, paddingBottom: 24 },
  sectionHeader: {
    fontSize: 12,
    fontWeight: "bold",
    color: NAVY,
    marginTop: 14,
    marginLeft: 6,
  },
  row: { flexDirection: "row" },
  filler: { flex: 1, marginHorizontal: 6 },
  empty: {
    textAlign: "center",
    color: "#666666",
    marginTop: 40,
    fontSize: 15,
  },
  footer: { alignItems: "center", marginTop: 16 },
  footerText: { fontSize: 11, color: "#888888", marginTop: 4 },
});