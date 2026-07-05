import "./Admin.css";

import {
    FaUsers,
    FaClock,
    FaCheckCircle,
    FaTimesCircle,
    FaSearch,
    FaTrash,
    FaCheck,
    FaTimes,
} from "react-icons/fa";

function Admin() {

    const players = [

        {
            id: 1,
            name: "Shivam Jha",
            uid: "123456789",
            level: 68,
            phone: "9876543210",
            status: "Pending",
        },

        {
            id: 2,
            name: "Rahul Kumar",
            uid: "852741963",
            level: 72,
            phone: "9988776655",
            status: "Approved",
        },

        {
            id: 3,
            name: "Aman Singh",
            uid: "963258741",
            level: 59,
            phone: "9123456780",
            status: "Rejected",
        },

    ];

    return (

        <section className="admin">

            <div className="admin-header">

                <h1>GAME OF SKILL ADMIN PANEL</h1>

                <p>
                    Manage all tournament registrations from one place.
                </p>

            </div>

            <div className="stats">

                <div className="card">

                    <FaUsers className="card-icon" />

                    <h2>125</h2>

                    <span>Total Players</span>

                </div>

                <div className="card">

                    <FaClock className="card-icon" />

                    <h2>45</h2>

                    <span>Pending</span>

                </div>

                <div className="card">

                    <FaCheckCircle className="card-icon" />

                    <h2>70</h2>

                    <span>Approved</span>

                </div>

                <div className="card">

                    <FaTimesCircle className="card-icon" />

                    <h2>10</h2>

                    <span>Rejected</span>

                </div>

            </div>

            <div className="search-box">

                <FaSearch />

                <input
                    type="text"
                    placeholder="Search by Player Name or UID..."
                />

            </div>

            <div className="table-container">

                <table>

                    <thead>

                        <tr>

                            <th>Name</th>

                            <th>UID</th>

                            <th>Level</th>

                            <th>Phone</th>

                            <th>Status</th>

                            <th>Actions</th>

                        </tr>

                    </thead>

                    <tbody>

                        {players.map((player) => (

                            <tr key={player.id}>

                                <td>{player.name}</td>

                                <td>{player.uid}</td>

                                <td>{player.level}</td>

                                <td>{player.phone}</td>

                                <td>

                                    <span className={`status ${player.status.toLowerCase()}`}>

                                        {player.status}

                                    </span>

                                </td>

                                <td>

                                    <button className="approve">

                                        <FaCheck />

                                    </button>

                                    <button className="reject">

                                        <FaTimes />

                                    </button>

                                    <button className="delete">

                                        <FaTrash />

                                    </button>

                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            </div>

        </section>

    );

}

export default Admin;