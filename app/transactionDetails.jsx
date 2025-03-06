import {
  expenseCategoryIcons,
  incomeCategoryIcons,
} from "@/constants/CategoryIcons";
import { Colors } from "@/constants/Colors";
import { FontStyles } from "@/constants/Fonts";
import { addTransaction, setTransactions } from "@/redux/transactionSlice";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Link, useFocusEffect, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  Modal,
  Pressable,
  Button,
  TouchableOpacity,
  Image,
} from "react-native";
import DateTimePicker from "react-native-ui-datepicker";
import { useDispatch } from "react-redux";

const TransactionDetail = ({ setTransactionModal, item }) => {
  const [tab, setTab] = useState("expense");
  const [amount, setAmount] = useState(0);

  const [categoryModal, setCategoryModal] = useState(false);
  const [category, setCategory] = useState(null);

  const [noteModal, seModalNote] = useState(false);
  const [note, setNote] = useState(null);

  const [dateModal, setDateModal] = useState(false);
  const [date, setDate] = useState(null);

  const dispatch = useDispatch();
  const router = useRouter();

  const [initialState, setInitialState] = useState(null);

  useEffect(() => {
    setTab(item.type);
    setAmount(item.amount);
    setCategory(item.category);
    setNote(item.note);
    setDate(item.date);
    // setDate(new Date(item.date));
    setInitialState(item);
  }, []);

  const expenseCategories = [
    {
      name: "Food",
      icon: require("../assets/images/CategoryIconSet/FoodIcon.png"),
    },
    {
      name: "Shopping",
      icon: require("../assets/images/CategoryIconSet/ShoppingIcon.png"),
    },
    {
      name: "Entertainment",
      icon: require("../assets/images/CategoryIconSet/EntertainmentIcon.png"),
    },
    {
      name: "Travel",
      icon: require("../assets/images/CategoryIconSet/TravelIcon.png"),
    },
    {
      name: "Health",
      icon: require("../assets/images/CategoryIconSet/HealthIcon.png"),
    },
    {
      name: "Home",
      icon: require("../assets/images/CategoryIconSet/HomeIcon.png"),
    },
    {
      name: "Education",
      icon: require("../assets/images/CategoryIconSet/EducationIcon.png"),
    },
    {
      name: "Exercise",
      icon: require("../assets/images/CategoryIconSet/ExerciseIcon.png"),
    },
    {
      name: "Electronics",
      icon: require("../assets/images/CategoryIconSet/ElectronicsIcon.png"),
    },
    {
      name: "Other",
      icon: require("../assets/images/CategoryIconSet/OtherIcon.png"),
    },
  ];

  const incomeCategories = [
    {
      name: "Salary",
      icon: require("../assets/images/CategoryIconSet/SalaryIcon.png"),
    },
    {
      name: "Gift",
      icon: require("../assets/images/CategoryIconSet/GiftIcon.png"),
    },
    {
      name: "Other",
      icon: require("../assets/images/CategoryIconSet/OtherIcon.png"),
    },
  ];

  // const dispatch = useDispatch();

  const handleSave = async () => {
    const storedTransactions = await AsyncStorage.getItem("transactions");
    if (storedTransactions) {
      const parsedTransactions = JSON.parse(storedTransactions);

      for (let i = 0; i < parsedTransactions.length; i++) {
        if (parsedTransactions[i].id === item.id) {
          parsedTransactions[i].amount = amount;
          parsedTransactions[i].category = category;
          parsedTransactions[i].note = note;
          parsedTransactions[i].type = tab;
          parsedTransactions[i].date = date.toISOString();
        }
      }

      parsedTransactions.sort((a, b) => new Date(b.date) - new Date(a.date));

      await AsyncStorage.setItem(
        "transactions",
        JSON.stringify(parsedTransactions)
      );
      dispatch(setTransactions(parsedTransactions));
      setTransactionModal(false);
    }
  };

  return (
    <View
      style={{
        flex: 1,
        display: "flex",
        justifyContent: "flex-start",
        backgroundColor: Colors.lightGray,
      }}
    >
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          padding: 20,
          width: "100%",
        }}
      >
        <Text style={[FontStyles.smallBold, { color: Colors.black }]}>
          Transaction Detail
        </Text>
        <TouchableOpacity onPress={() => setTransactionModal(false)}>
          <Image
            source={require("../assets/images/ExitIcon.png")}
            style={{ width: 24, height: 24 }}
          />
        </TouchableOpacity>
      </View>

      {/* <View style={{ padding: 20 }}>
        <View style={styles.tabContainer}>
          <Pressable
            style={tab === "expense" ? styles.tabActive : styles.tabInactive}
            onPress={() => setTab("expense")}
          >
            <Text
              style={[
                FontStyles.midRegular,
                tab === "expense"
                  ? { color: Colors.white }
                  : { color: Colors.black },
              ]}
            >
              Expense
            </Text>
          </Pressable>
          <Pressable
            style={tab === "income" ? styles.tabActive : styles.tabInactive}
            onPress={() => setTab("income")}
          >
            <Text
              style={[
                FontStyles.midRegular,
                tab === "income"
                  ? { color: Colors.white }
                  : { color: Colors.black },
              ]}
            >
              Income
            </Text>
          </Pressable>
        </View>
      </View> */}

      <View style={{ padding: 20 }}>
        <View style={styles.amountInput}>
          <Text style={[FontStyles.bigBold, { color: Colors.black }]}>Rs.</Text>
          <TextInput
            keyboardType="numeric"
            placeholder="0"
            value={amount}
            style={[FontStyles.bigBold, { color: Colors.black }]}
            onChange={(event) => setAmount(event.nativeEvent.text)}
          />
        </View>
      </View>

      <View style={{ padding: 20, flex: 1, gap: 20 }}>
        <Pressable onPress={() => setCategoryModal(true)}>
          <View style={styles.buttonStyles}>
            {category ? (
              <CategoryIcon category={category} type={tab} />
            ) : (
              <Image
                source={require("../assets/images/CategoryIcon.png")}
                style={{ width: 36, height: 36 }}
              />
            )}
            <Text style={[FontStyles.midRegular, { color: Colors.black }]}>
              {category ? category : "Select Category"}
            </Text>
          </View>
        </Pressable>

        <View style={styles.buttonStyles}>
          <Image
            source={require("../assets/images/NoteIcon.png")}
            style={{ width: 36, height: 36 }}
          />
          <TextInput
            placeholder="Note"
            value={note ? note : ""}
            style={[FontStyles.midRegular, { color: Colors.black }]}
            onChange={(event) => setNote(event.nativeEvent.text)}
          />
        </View>

        <Pressable onPress={() => setDateModal(true)}>
          <View style={styles.buttonStyles}>
            <Image
              source={require("../assets/images/DateIcon.png")}
              style={{ width: 36, height: 36 }}
            />

            <Text style={[FontStyles.midRegular, { color: Colors.black }]}>
              {date
                ? new Date(date).toLocaleDateString("en-GB", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  })
                : "Date"}
            </Text>
          </View>
        </Pressable>
      </View>

      <Modal
        animationType="slide"
        transparent={true}
        visible={categoryModal}
        onRequestClose={() => {
          console.warn("closed");
        }}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalSubCotainer}>
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
                padding: 20,
                width: "100%",
              }}
            >
              <Text style={[FontStyles.smallBold, { color: Colors.black }]}>
                Select Category
              </Text>
              <TouchableOpacity onPress={() => setCategoryModal(false)}>
                <Image
                  source={require("../assets/images/ExitIcon.png")}
                  style={{ width: 24, height: 24 }}
                />
              </TouchableOpacity>
            </View>
            <View style={styles.categoryIconContainer}>
              {tab === "expense"
                ? expenseCategories.map((category) => (
                    <Pressable
                      key={category.name}
                      style={styles.categoryIconItem}
                      onPress={() => {
                        setCategory(category.name);
                        setCategoryModal(false);
                      }}
                    >
                      <View>
                        <Image
                          source={category.icon}
                          style={{ width: 36, height: 36 }}
                        />
                      </View>
                      <Text>{category.name}</Text>
                    </Pressable>
                  ))
                : incomeCategories.map((category) => (
                    <Pressable
                      key={category.name}
                      style={styles.categoryIconItem}
                      onPress={() => {
                        setCategory(category.name);
                        setCategoryModal(false);
                      }}
                    >
                      <View>
                        <Image
                          source={category.icon}
                          style={{ width: 36, height: 36 }}
                        />
                      </View>
                      <Text>{category.name}</Text>
                    </Pressable>
                  ))}
            </View>
          </View>
        </View>
      </Modal>

      <Modal
        animationType="slide"
        transparent={true}
        visible={dateModal}
        onRequestClose={() => {
          console.warn("closed");
        }}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalSubCotainer}>
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
                padding: 20,
                width: "100%",
              }}
            >
              <Text style={[FontStyles.smallBold, { color: Colors.black }]}>
                Select Date
              </Text>
              <TouchableOpacity onPress={() => setDateModal(false)}>
                <Image
                  source={require("../assets/images/ExitIcon.png")}
                  style={{ width: 24, height: 24 }}
                />
              </TouchableOpacity>
            </View>
            <DateTimePicker
              onChange={(event) => {
                if (event?.date) {
                  // Parse the date from the event and convert it to a Date object
                  const selectedDate = new Date(event.date);

                  // Adjust the date to avoid timezone offsets (works in most cases)
                  const localDate = new Date(
                    selectedDate.getTime() -
                      selectedDate.getTimezoneOffset() * 60000
                  );

                  // console.log(localDate); // Check the adjusted date
                  setDate(localDate);
                  setDateModal(false);
                }
              }}
            />
          </View>
        </View>
      </Modal>

      {/* Save Section */}
      <View style={styles.saveContainer}>
        <Pressable
          style={[
            styles.saveButton,
            {
              opacity:
                (amount > 0 && item.amount !== amount) ||
                item.category !== category ||
                item.note !== note ||
                item.date !== date
                  ? 1
                  : 0.5,
            },
            // { opacity: amount && category && date ? 1 : 0.5 },
          ]}
          pointerEvents={
            amount && parseInt(amount) > 0 && category && date ? "auto" : "none"
          }
          onPress={handleSave}
        >
          <Text style={[FontStyles.smallBold, { color: Colors.white }]}>
            Save
          </Text>
        </Pressable>
      </View>
    </View>
  );
};

const CategoryIcon = ({ category, type }) => {
  console.log(category, type);

  const icon =
    type === "expense"
      ? expenseCategoryIcons[category] || expenseCategoryIcons.Other
      : incomeCategoryIcons[category] || incomeCategoryIcons.Other;
  return <Image source={icon} style={{ width: 36, height: 36 }} />;
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    display: "flex",
    justifyContent: "flex-start",
    backgroundColor: Colors.lightGray,
    paddingTop: 35,
  },
  headerContainer: {
    padding: 20,
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  amountInput: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "center",
    backgroundColor: Colors.white,
    borderRadius: 10,
    padding: 20,
    alignItems: "center",
  },
  buttonStyles: {
    flexDirection: "row",
    gap: 20,
    alignItems: "center",
    backgroundColor: Colors.white,
    borderRadius: 10,
    padding: 20,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: Colors.lightGray,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  modalSubCotainer: {
    width: "100%",
    backgroundColor: Colors.white,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  categoryIconContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    padding: 10,
  },
  categoryIconItem: {
    width: "30%",
    alignItems: "center",
    marginBottom: 20,
  },
  saveContainer: {
    backgroundColor: Colors.white,
    padding: 20,
    display: "flex",
    alignItems: "center",
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },
  saveButton: {
    backgroundColor: Colors.black,
    width: "100%",
    alignItems: "center",
    padding: 10,
    borderRadius: 10,
  },
  tabContainer: {
    display: "flex",
    flexDirection: "row",
    width: "100%", // Ensure it takes full width
    justifyContent: "space-between",
    backgroundColor: Colors.white,
    borderRadius: 10,
  },

  tabActive: {
    display: "flex",
    justifyContent: "center", // This will center the content horizontally
    alignItems: "center", // This will center the content vertically
    backgroundColor: Colors.black,
    borderRadius: 10,
    paddingVertical: 10, // Add vertical padding for consistent spacing
    flex: 1, // Ensures the active tab takes full width
  },

  tabInactive: {
    display: "flex",
    justifyContent: "center", // This will center the content horizontally
    alignItems: "center", // This will center the content vertically
    borderRadius: 10,
    paddingVertical: 10, // Add vertical padding for consistent spacing
    flex: 1, // Ensures the inactive tab takes full width
  },
});

export default TransactionDetail;
