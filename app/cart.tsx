import { useState } from "react";
import {
  FlatList,
  Modal,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import Header from "../src/components/Header";
import { useApp } from "../src/context/AppContext";
import { formatRupiah } from "../src/utils/format";

export default function CartScreen() {
  const { cart, updateQty, checkout, darkMode } = useApp();
  const [showModal, setShowModal] = useState(false);
  const [successModal, setSuccessModal] = useState(false);

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <View
      style={{ flex: 1, backgroundColor: darkMode ? "#121212" : "#F5F1E9" }}
    >
      <Header title="Cart" />

      <FlatList
        data={cart}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 15, paddingBottom: 120 }}
        ListEmptyComponent={
          <Text style={{ color: darkMode ? "#fff" : "#000", marginTop: 20 }}>
            Cart is empty
          </Text>
        }
        renderItem={({ item }) => (
          <View
            style={[
              styles.card,
              { backgroundColor: darkMode ? "#1E1E1E" : "#E8D8C3" },
            ]}
          >
            <Text style={[styles.name, { color: darkMode ? "#fff" : "#000" }]}>
              {item.name}
            </Text>

            <Text style={{ color: darkMode ? "#ccc" : "#333" }}>
              {formatRupiah(item.price)}
            </Text>

            <View style={styles.qtyRow}>
              <TouchableOpacity
                style={[
                  styles.qtyBtn,
                  { backgroundColor: darkMode ? "#3A5A70" : "#C8A96A" },
                ]}
                onPress={() => updateQty(item.id, item.qty - 1)}
              >
                <Text style={styles.qtyText}>−</Text>
              </TouchableOpacity>

              <Text
                style={[
                  styles.qtyNumber,
                  { color: darkMode ? "#fff" : "#000" },
                ]}
              >
                {item.qty}
              </Text>

              <TouchableOpacity
                style={[
                  styles.qtyBtn,
                  { backgroundColor: darkMode ? "#3A5A70" : "#C8A96A" },
                ]}
                onPress={() => updateQty(item.id, item.qty + 1)}
              >
                <Text style={styles.qtyText}>＋</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />

      {cart.length > 0 && (
        <View
          style={[
            styles.footer,
            { backgroundColor: darkMode ? "#1E1E1E" : "#fff" },
          ]}
        >
          <Text
            style={{ color: darkMode ? "#fff" : "#000", fontWeight: "bold" }}
          >
            Total: {formatRupiah(total)}
          </Text>

          <TouchableOpacity
            style={[
              styles.checkoutBtn,
              { backgroundColor: darkMode ? "#2F3E46" : "#3E2C23" },
            ]}
            onPress={() => setShowModal(true)}
          >
            <Text style={styles.checkoutText}>Checkout</Text>
          </TouchableOpacity>
        </View>
      )}

      <Modal visible={showModal} transparent animationType="fade">
        <View style={styles.overlay}>
          <View
            style={[
              styles.modal,
              { backgroundColor: darkMode ? "#1E1E1E" : "#fff" },
            ]}
          >
            <Text
              style={[styles.modalTitle, { color: darkMode ? "#fff" : "#000" }]}
            >
              Confirm Order
            </Text>

            <View
              style={{
                height: 1,
                backgroundColor: darkMode ? "#444" : "#ddd",
                marginVertical: 12,
              }}
            />

            {cart.map((item) => (
              <Text
                key={item.id}
                style={{ marginBottom: 5, color: darkMode ? "#fff" : "#000" }}
              >
                {item.name} x{item.qty}
              </Text>
            ))}

            <View
              style={{
                height: 1,
                backgroundColor: darkMode ? "#444" : "#ddd",
                marginTop: 8,
                marginBottom: 10,
              }}
            />

            <Text
              style={{ fontWeight: "bold", color: darkMode ? "#fff" : "#000" }}
            >
              Total: {formatRupiah(total)}
            </Text>

            <View style={styles.modalActions}>
              <TouchableOpacity
                style={[styles.modalBtn, { backgroundColor: "#ccc" }]}
                onPress={() => setShowModal(false)}
              >
                <Text style={{ color: "#000" }}>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.modalBtn,
                  { backgroundColor: darkMode ? "#3A5A70" : "#C8A96A" },
                ]}
                onPress={() => {
                  setShowModal(false);
                  checkout();
                  setSuccessModal(true);
                }}
              >
                <Text style={{ color: "#fff", fontWeight: "bold" }}>
                  Confirm
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      <Modal visible={successModal} transparent animationType="fade">
        <SafeAreaView style={styles.overlay}>
          <View
            style={[
              styles.modalSuccess,
              { backgroundColor: darkMode ? "#1E1E1E" : "#fff" },
            ]}
          >
            <Text
              style={[styles.modalTitle, { color: darkMode ? "#fff" : "#000" }]}
            >
              Order Success
            </Text>

            <Text
              style={{
                textAlign: "center",
                marginTop: 10,
                color: darkMode ? "#fff" : "#000",
              }}
            >
              Your order has been placed successfully!
            </Text>

            <TouchableOpacity
              style={[
                styles.okBtn,
                { backgroundColor: darkMode ? "#3A5A70" : "#C8A96A" },
              ]}
              onPress={() => setSuccessModal(false)}
            >
              <Text style={{ color: "#fff", fontWeight: "bold" }}>OK</Text>
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 15,
    borderRadius: 14,
    marginBottom: 12,
  },
  name: {
    fontWeight: "bold",
    fontSize: 15,
    marginBottom: 5,
  },
  qtyRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
  },
  qtyBtn: {
    width: 32,
    height: 32,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  qtyText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  qtyNumber: {
    marginHorizontal: 12,
    fontSize: 16,
    fontWeight: "bold",
  },
  footer: {
    padding: 15,
    borderTopWidth: 1,
    borderColor: "#ddd",
  },
  checkoutBtn: {
    marginTop: 10,
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
  },
  checkoutText: {
    color: "#fff",
    fontWeight: "bold",
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modal: {
    width: "80%",
    borderRadius: 16,
    padding: 20,
    maxHeight: "85%",
  },
  modalSuccess: {
    width: "80%",
    borderRadius: 16,
    padding: 20,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
  },
  modalActions: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 15,
  },
  modalBtn: {
    flex: 1,
    padding: 10,
    borderRadius: 10,
    alignItems: "center",
    marginHorizontal: 5,
  },
  okBtn: {
    padding: 10,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 20,
  },
});
