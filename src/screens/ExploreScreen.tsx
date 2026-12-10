
import React, { useState, useCallback, useMemo } from "react";
import {
  View,
  Text,
  TextInput,
  SectionList,
  StyleSheet,
  RefreshControl,
  useWindowDimensions,
  Pressable
} from "react-native";
import { useFocusEffect, CompositeScreenProps } from "@react-navigation/native";
import { BottomTabScreenProps } from "@react-navigation/bottom-tabs";
import { NativeStackScreenProps } from "@react-navigation/native-stack";

import { RootStackParamList, TabParamList, StudySpace } from "../types";
import SpaceCard from "../components/SpaceCard";
import FilterChip from "../components/FilterChip";

type Props = CompositeScreenProps<
  BottomTabScreenProps<TabParamList, "Explore">,
  NativeStackScreenProps<RootStackParamList>
> & {
  spaces: StudySpace[];
  favorites: string[];
  onFavorite: (id: string) => void;
};

type Filter = "All" | "Quiet" | "Group" | "Open now";

export default function ExploreScreen({
  navigation,
  spaces,
  favorites,
  onFavorite
}: Props) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<Filter>("All");
  const [refreshing, setRefreshing] = useState(false);
  const [lastRefreshed, setLastRefreshed] = useState(
    new Date().toLocaleTimeString()
  );

  const { width } = useWindowDimensions();
  const numColumns = width >= 600 ? 2 : 1;

  const refresh = useCallback(() => {
    setRefreshing(true);
    setLastRefreshed(new Date().toLocaleTimeString());
    setRefreshing(false);
  }, []);

  useFocusEffect(
    useCallback(() => {
      setLastRefreshed(new Date().toLocaleTimeString());
    }, [])
  );

  const filtered = useMemo(() => {
    return spaces.filter((space) => {
      const matchesSearch =
        space.name.toLowerCase().includes(search.toLowerCase()) ||
        space.building.toLowerCase().includes(search.toLowerCase());

      const matchesFilter =
        filter === "All" ||
        (filter === "Quiet" && space.type === "Quiet") ||
        (filter === "Group" && space.type === "Group") ||
        (filter === "Open now" &&
          space.bookedSlots.length < space.slots.length);

      return matchesSearch && matchesFilter;
    });
  }, [spaces, search, filter]);

  const bestMatch = useMemo(() => {
    return [...filtered]
      .filter(
        (space) =>
          space.type === "Quiet" &&
          space.slots.some(
            (slot) => !space.bookedSlots.includes(slot)
          )
      )
      .sort(
        (a, b) =>
          a.occupied / a.seats - b.occupied / b.seats
      )[0];
  }, [filtered]);

  const sections = useMemo(() => {
    const buildings = ["Main Library", "ICT Building"];

    return buildings
      .map((building) => {
        const items = filtered.filter(
          (space) => space.building === building
        );

        const rows: StudySpace[][] = [];

        for (let i = 0; i < items.length; i += numColumns) {
          rows.push(items.slice(i, i + numColumns));
        }

        return {
          title: building,
          data: rows
        };
      })
      .filter((section) => section.data.length > 0);
  }, [filtered, numColumns]);

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.search}
        placeholder="Search spaces or buildings..."
        value={search}
        onChangeText={setSearch}
      />

      <View style={styles.chips}>
        {(["All", "Quiet", "Group", "Open now"] as Filter[]).map(
          (item) => (
            <FilterChip
              key={item}
              label={item}
              active={filter === item}
              onPress={() => setFilter(item)}
            />
          )
        )}
      </View>

      {bestMatch ? (
        <Pressable
          style={styles.banner}
          onPress={() =>
            navigation.navigate("SpaceDetails", {
              spaceId: bestMatch.id
            })
          }
        >
          <Text style={styles.bannerTitle}>
            ★ Best match right now
          </Text>
          <Text>{bestMatch.name}</Text>
          <Text style={styles.bannerNote}>
            {Math.round(
              (bestMatch.occupied / bestMatch.seats) * 100
            )}% occupied · Tap to see details
          </Text>
        </Pressable>
      ) : (
        <Text style={styles.emptyMatch}>
          No best match available right now.
        </Text>
      )}

      <Text style={styles.refreshText}>
        Last refreshed: {lastRefreshed}
      </Text>

      <SectionList
        sections={sections}
        keyExtractor={(row) =>
          row.map((item) => item.id).join("-")
        }
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={refresh}
          />
        }
        renderSectionHeader={({ section }) => (
          <Text style={styles.sectionHeader}>
            {section.title}
          </Text>
        )}
        renderItem={({ item: row }) => (
          <View style={styles.row}>
            {row.map((space) => (
              <View
                key={space.id}
                style={[
                  styles.column,
                  { width: `${100 / numColumns}%` }
                ]}
              >
                <SpaceCard
                  space={space}
                  favorite={favorites.includes(space.id)}
                  onPress={() =>
                    navigation.navigate("SpaceDetails", {
                      spaceId: space.id
                    })
                  }
                  onFavorite={() => onFavorite(space.id)}
                />
              </View>
            ))}
          </View>
        )}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <Text style={styles.empty}>
            No spaces match your search.
          </Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F8FC",
    padding: 15
  },
  search: {
    backgroundColor: "#EEEEF5",
    borderRadius: 20,
    padding: 12,
    marginBottom: 12
  },
  chips: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 12
  },
  banner: {
    backgroundColor: "#FFF1C9",
    padding: 13,
    borderRadius: 10,
    marginBottom: 12
  },
  bannerTitle: {
    fontWeight: "bold",
    color: "#765000"
  },
  bannerNote: {
    fontSize: 11,
    color: "#666",
    marginTop: 4
  },
  emptyMatch: {
    padding: 10,
    color: "#777"
  },
  refreshText: {
    color: "#777",
    fontSize: 11,
    marginBottom: 8
  },
  sectionHeader: {
    fontWeight: "bold",
    color: "#1A1751",
    fontSize: 15,
    marginVertical: 8
  },
  list: {
    paddingBottom: 25
  },
  row: {
    flexDirection: "row",
    width: "100%"
  },
  column: {
    paddingHorizontal: 4,
    minWidth: 0
  },
  empty: {
    textAlign: "center",
    color: "#777",
    marginTop: 30
  }
});
