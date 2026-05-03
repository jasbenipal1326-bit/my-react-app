export default function Clock() {
    const [time, setTime] = React.useState(new Date().toLocaleTimeString());

    React.useEffect(() => {
        const timerID = setInterval(() => {
            setTime(new Date().toLocaleTimeString());
        }, 1000);

        return () => clearInterval(timerID);
    }, []);

    return (
        <div>
            <h1>Current Time</h1>
            <p>{time}</p>
        </div>
    );
}