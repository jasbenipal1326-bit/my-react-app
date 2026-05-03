import React, { useState } from 'react';
import AddressForm from './AddressForm';

const OrderForm = () => {
    const [shipping, setShipping] = useState({ address: '', city: '', zip: '' });
    const [billing, setBilling] = useState({ address: '', city: '', zip: '' });
    const [isSame, setIsSame] = useState(false);

    const handleShippingChange = (e) => {
        const { name, value } = e.target;
        const updatedShipping = { ...shipping, [name]: value };
        setShipping(updatedShipping);

        // If checkbox is active, keep billing in sync immediately
        if (isSame) {
            setBilling(updatedShipping);
        }
    };

    const handleBillingChange = (e) => {
        const { name, value } = e.target;
        setBilling({ ...billing, [name]: value });
    };

    const handleCheckboxChange = () => {
        if (!isSame) {
            setBilling({ ...shipping });
        }
        setIsSame(!isSame);
    };

    return (
        <div style={{ padding: '20px' }}>
            <AddressForm
                title="Shipping Address"
                data={shipping}
                onChange={handleShippingChange}
            />

            <label style={{ display: 'block', margin: '15px 0' }}>
                <input type="checkbox" checked={isSame} onChange={handleCheckboxChange} />
                Billing Address is same as Shipping Address
            </label>

            <AddressForm
                title="Billing Address"
                data={billing}
                onChange={handleBillingChange}
                disabled={isSame}
            />
        </div>
    );
};

export default OrderForm;