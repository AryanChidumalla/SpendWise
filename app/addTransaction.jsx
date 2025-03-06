import { Colors } from "@/constants/Colors";
import { FontStyles } from "@/constants/Fonts";
import { addTransaction, setTransactions } from "@/redux/transactionSlice";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Link, useRouter } from "expo-router";
import React, { useState } from "react";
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
// import { v4 } from "uuid";
// import { v4 as uuid } from "uuid";

const addTransactionPage = () => {
  const [amount, setAmount] = useState(null);

  const [categoryModal, setCategoryModal] = useState(false);
  const [category, setCategory] = useState(null);

  const [noteModal, seModalNote] = useState(false);
  const [note, setNote] = useState(null);

  const [dateModal, setDateModal] = useState(false);
  const [date, setDate] = useState(null);

  const [tab, setTab] = useState("expense");

  const dispatch = useDispatch();
  const router = useRouter();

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

  const generateId = () => `${Date.now()}-${Math.floor(Math.random() * 1000)}`;

  // console.log(v4());

  const handleSave = async () => {
    // Ensure that the date is correctly set and formatted before saving
    if (!amount || !category || !date) {
      console.log("Please fill all fields.");
      return;
    }

    // Create an object with the transaction data
    const transaction = {
      id: generateId(),
      amount: amount,
      category: category.name,
      note: note,
      type: tab,
      date: date.toISOString(), // Format date as an ISO string for consistency
    };

    try {
      // Retrieve existing transactions (if any) from AsyncStorage
      const existingTransactions = await AsyncStorage.getItem("transactions");

      // If no existing transactions, initialize with an empty array
      const transactions = existingTransactions
        ? JSON.parse(existingTransactions)
        : [];

      // Add the new transaction to the array
      transactions.push(transaction);

      // Sort by date before saving (newest first)
      transactions.sort((a, b) => new Date(b.date) - new Date(a.date));

      // Save the updated transactions array to AsyncStorage
      await AsyncStorage.setItem("transactions", JSON.stringify(transactions));

      // Dispatch the action to update Redux state
      // dispatch(addTransaction(transaction));
      dispatch(setTransactions(transactions));

      // Navigate back
      router.back();
    } catch (error) {
      console.error("Error saving transaction:", error);
    }
  };

  //   if (date) {
  //     const formattedDate = new Date(date).toLocaleDateString("en-GB", {
  //       day: "2-digit",
  //       month: "short",
  //     });
  //     console.log(formattedDate);
  //   }

  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        <Text style={[FontStyles.smallBold, { color: Colors.black }]}>
          Add Transaction
        </Text>
      </View>

      <View style={{ padding: 20 }}>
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
      </View>

      <View style={{ padding: 20 }}>
        <View style={styles.amountInput}>
          <Text style={[FontStyles.bigBold, { color: Colors.black }]}>Rs.</Text>
          <TextInput
            keyboardType="numeric"
            placeholder="0"
            style={[FontStyles.bigBold, { color: Colors.black }]}
            onChange={(event) => setAmount(event.nativeEvent.text)}
          />
        </View>
      </View>

      <View style={{ padding: 20, flex: 1, gap: 20 }}>
        <Pressable onPress={() => setCategoryModal(true)}>
          <View style={styles.buttonStyles}>
            {category ? (
              <Image source={category.icon} style={{ width: 36, height: 36 }} />
            ) : (
              <Image
                source={require("../assets/images/CategoryIcon.png")}
                style={{ width: 36, height: 36 }}
              />
            )}
            <Text style={[FontStyles.midRegular, { color: Colors.black }]}>
              {category ? category.name : "Select Category"}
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
                        setCategory(category);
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
                        setCategory(category);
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

                  //   console.log(localDate); // Check the adjusted date
                  setDate(localDate);
                  setDateModal(false);
                }
              }}
            />
            {/* <DateTimePicker
              onChange={(event) => {
                const date = new Date(event.date);

                const formattedDate = `${date.getDate()} ${date.toLocaleString(
                  "en-US",
                  { month: "long" }
                )} ${date.getFullYear()}`;
                setDate(event.date);
                setDateModal(false);
              }}
            /> */}
          </View>
        </View>
      </Modal>

      {/* Save Section */}
      <View style={styles.saveContainer}>
        <Pressable
          style={[
            styles.saveButton,
            { opacity: amount && category && date ? 1 : 0.5 },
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

export default addTransactionPage;
