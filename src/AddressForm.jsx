export default function AddressForm({
    header = "Shipping Address",
    addressData,
    setAddressData,
}) {
    return (
        <>
            <h2>{header}</h2>
            <input
                onInput={(e) =>
                    setAddressData({ ...addressData, address: e.target.value })
                }
                value={addressData.address}
                placeholder="Address"
            />
            <input
                value={addressData.city}
                placeholder="City"
                onInput={(e) =>
                    setAddressData({ ...addressData, city: e.target.value })
                }
            />
            <input
                onInput={(e) =>
                    setAddressData({ ...addressData, postalCode: e.target.value })
                }
                value={addressData.postalCode}
                placeholder="Postal Code"
            />
        </>
    );
}