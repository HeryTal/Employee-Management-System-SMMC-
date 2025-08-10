import PropTypes from 'prop-types'; // Importez PropTypes depuis prop-types
import { useState } from 'react';
import { FaUserFriends,FaSignInAlt, FaUserTimes, FaBars, FaClock } from 'react-icons/fa';
import { FiLogOut } from 'react-icons/fi';
import logo from '../assets/smmc.png';
import { NavLink } from 'react-router-dom';

const Sidebar = ({ children }) => {
    const [isOpen, setIsOpen] = useState(false);
    const toggle = () => setIsOpen(!isOpen);

    const menuItem = [
        {
            path: '/employee',
            name: 'Employee',
            icon: <FaUserFriends />,
        },
        {
            path: '/Entry',
            name: 'Entrée',
            icon: <FaSignInAlt />,
        },
        {
            path: '/Sortie',
            name: 'Sortie',
            icon: <FiLogOut />,
        },
      
        {
            path: '/Absent',
            name: 'Congé',
            icon: <FaUserTimes />,
        },
        {
            path: '/Hours',
            name: 'Heure de travail',
            icon: <FaClock />,
        },
       
    ];

    return (
        <div className="container">
            <div style={{ width: isOpen ? '300px' : '50px' }} className="sidebar">
                <div className="top-section">
                    <img src={logo} style={{ display: isOpen ? 'block' : 'none' }} alt="exemple" />
                    <div style={{ marginLeft: isOpen ? '50px' : '0px' }} className="bars">
                        <FaBars onClick={toggle} />
                    </div>
                </div>
                {menuItem.map((item, index) => (
                    <NavLink to={item.path} key={index} className="link" activeClassName="active">
                        <div className="icon">{item.icon}</div>
                        <div style={{ display: isOpen ? 'block' : 'none' }} className="link_text">
                            {item.name}
                        </div>
                    </NavLink>
                ))}
            </div>
            <main>{children}</main>
        </div>
    );
};

// Ajoutez la validation de prop-types pour 'children'
Sidebar.propTypes = {
    children: PropTypes.node.isRequired,
};

export default Sidebar;
