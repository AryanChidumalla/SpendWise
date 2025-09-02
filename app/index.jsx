import { StatusBar } from "expo-status-bar";
import { Colors } from "@/constants/Colors";
import React, { useEffect, useState } from "react";
import {
  Text,
  View,
  StyleSheet,
  Image,
  TouchableOpacity,
  Pressable,
  Modal,
} from "react-native";
import { FontStyles } from "@/constants/Fonts";
import { Link, router, useLocalSearchParams } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useDispatch, useSelector } from "react-redux";
import { setTransactions } from "@/redux/transactionSlice";
import {
  expenseCategoryIcons,
  incomeCategoryIcons,
} from "@/constants/CategoryIcons";
import { FlatList } from "react-native";
import TransactionDetail from "./transactionDetails";
import { Header } from "@/components/Header";
import { TranscationTotal } from "./transactionTotal";
// import { setParams } from "expo-router/build/global-state/routing";

const HomePage = () => {
  const dispatch = useDispatch();
  const transactions = useSelector((state) => state.transactions.transactions);

  const [totalIncome, setTotalIncome] = useState(0);
  const [totalExpense, setTotalExpense] = useState(0);

  const [transactionModal, setTransactionModal] = useState(false);
  const [transactionDetails, setTransactionDetails] = useState(null);

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const storedTransactions = await AsyncStorage.getItem("transactions");
        if (storedTransactions) {
          const parsedTransactions = JSON.parse(storedTransactions);

          let tempIncome = 0;
          parsedTransactions.forEach((transaction) => {
            if (transaction.type === "income") {
              tempIncome += parseInt(transaction.amount);
            }
          });
          setTotalIncome(tempIncome);

          let tempExpense = 0;
          parsedTransactions.forEach((transaction) => {
            if (transaction.type === "expense") {
              tempExpense += parseInt(transaction.amount);
            }
          });
          setTotalExpense(tempExpense);

          dispatch(setTransactions(parsedTransactions));
        }
      } catch (error) {
        console.error("Error fetching transactions: ", error);
      }
    };

    fetchTransactions();
  }, [dispatch]);

  // Recalculate totalExpense whenever transactions change
  useEffect(() => {
    let tempIncome = 0;
    transactions.forEach((transaction) => {
      if (transaction.type === "income") {
        tempIncome += parseInt(transaction.amount);
      }
    });
    setTotalIncome(tempIncome);

    let tempExpense = 0;
    transactions.forEach((transaction) => {
      if (transaction.type === "expense") {
        tempExpense += parseInt(transaction.amount);
      }
    });
    setTotalExpense(tempExpense);
  }, [transactions]); // This effect will run whenever transactions change

  const clearStorage = async () => {
    try {
      await AsyncStorage.clear();
      console.log("AsyncStorage has been cleared!");
    } catch (error) {
      console.error("Error clearing AsyncStorage:", error);
    }
  };

  // clearStorage();

  const renderTransactionItem = ({ item, index }) => {
    const nextItem = transactions[index + 1];
    const prevItem = transactions[index - 1];

    const formattedDate = new Date(item.date).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
    });

    return (
      <View>
        {item.date === prevItem?.date ? null : (
          <Text
            style={[
              FontStyles.midRegular,
              { color: Colors.black, paddingBottom: 10 },
            ]}
          >
            {formattedDate}
            {/* {new Date(item.date).toDateString()} */}
          </Text>
        )}
        {/* <Link href="/transactionDetails" asChild> */}
        <Pressable
          style={styles.transactionItem}
          onPress={() => {
            setTransactionModal(true);
            setTransactionDetails(item);
          }}
        >
          <View
            style={{
              display: "flex",
              flexDirection: "row",
              gap: 10,
              alignItems: "center",
            }}
          >
            <CategoryIcon category={item.category} type={item.type} />
            <Text style={[FontStyles.midBold, { color: Colors.black }]}>
              {item.category}
            </Text>
          </View>
          {/* <Text style={[FontStyles.midRegular, { color: Colors.black }]}>
            {new Date(item.date).toDateString()}
          </Text> */}
          <Text style={[FontStyles.midRegular, { color: Colors.black }]}>{`${
            item.type === "expense" ? "-" : "+"
          }${item.amount}`}</Text>
        </Pressable>
        {/* </Link> */}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {/* Profile Section */}
      {/* <View style={styles.profileContainer}>
        <Image
          source={require("../assets/images/profileIcon.png")}
          style={{ width: 36, height: 36 }}
        />
        <Text style={[FontStyles.smallRegular, { color: Colors.black }]}>
          Welcome!
        </Text>
      </View> */}

      <Header />
      {/* <View style={{ padding: 20 }}>
        <View style={styles.totalContainer}>
          <View>
            <Text style={[FontStyles.midRegular, { color: Colors.white }]}>
              Total
            </Text>
            <Text style={[FontStyles.bigBold, { color: Colors.white }]}>
              Rs. {totalIncome - totalExpense}
            </Text>
          </View>

          <View style={styles.incomeAndExpenseContainer}>
            <View style={styles.incomeItem}>
              <Text style={[FontStyles.smallRegular, { color: Colors.white }]}>
                Income
              </Text>
              <Text style={[FontStyles.midRegular, { color: Colors.white }]}>
                Rs. {totalIncome}
              </Text>
            </View>
            <View style={styles.expenseItem}>
              <Text style={[FontStyles.smallRegular, { color: Colors.white }]}>
                Expense
              </Text>
              <Text style={[FontStyles.midRegular, { color: Colors.white }]}>
                Rs. {totalExpense}
              </Text>
            </View>
          </View>
        </View>
      </View> */}
      <TranscationTotal />

      {/* Transaction Section */}
      <View style={styles.transactionHeader}>
        <Text style={[FontStyles.midBold, { color: Colors.black, flex: 1 }]}>
          Transactions
        </Text>
        {/* <Text
          style={[
            FontStyles.smallRegular,
            { color: Colors.black, flex: 1, textAlign: "right" },
          ]}
        >
          View All
        </Text> */}
      </View>

      {/* Transaction List */}
      {transactions.length > 0 ? (
        <FlatList
          data={transactions} // the array of transactions
          renderItem={renderTransactionItem} // how each item is rendered
          keyExtractor={(item, index) => index.toString()} // unique key for each item
          contentContainerStyle={styles.transactionList} // optional styling for the content container
        />
      ) : (
        <View style={{ flex: 1, padding: 20 }}>
          <Text style={[FontStyles.midRegular, { color: Colors.black }]}>
            No transactions yet.
          </Text>
        </View>
      )}

      {/* Add Section */}
      <View style={styles.addContainer}>
        <Link href="/addTransaction" asChild>
          <TouchableOpacity>
            <Image
              source={require("../assets/images/Add-Button.png")}
              style={{ width: 50, height: 50 }}
            />
          </TouchableOpacity>
        </Link>
      </View>

      <Modal
        animationType="slide"
        transparent={true}
        visible={transactionModal}
        onRequestClose={() => {
          console.warn("closed");
        }}
      >
        <TransactionDetail
          setTransactionModal={setTransactionModal}
          item={transactionDetails}
        />
      </Modal>
    </View>
  );
};

// CategoryIcon rendering function
const CategoryIcon = ({ category, type }) => {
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
    backgroundColor: Colors.white,
    paddingTop: 35,
  },
  profileContainer: {
    padding: 20,
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  totalContainer: {
    gap: 20,
    backgroundColor: Colors.black,
    padding: 20,
    borderRadius: 10,
    width: "100%",
  },
  incomeAndExpenseContainer: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  incomeItem: {
    flex: 1,
    alignItems: "flex-start",
  },
  expenseItem: {
    flex: 1,
    alignItems: "flex-end",
  },
  transactionHeader: {
    padding: 20,
    display: "flex",
    flexDirection: "row",
  },
  transactionList: {
    padding: 20,
    flexDirection: "column",
    gap: 20,
  },
  addContainer: {
    backgroundColor: Colors.white,
    padding: 20,
    display: "flex",
    alignItems: "center",
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },
  transactionItem: {
    width: "100%",
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 20,
    paddingTop: 10,
    paddingBottom: 10,
    backgroundColor: Colors.white,
    borderRadius: 10,
  },
});

export default HomePage;
