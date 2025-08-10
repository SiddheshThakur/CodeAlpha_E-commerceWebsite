//SIDEBAR
const menuItems = document.querySelectorAll(".menu-item");

// MESSAGES
const messagesNotification = document.querySelector('#messages-notification');
const messages = document.querySelector('.messages');
const message = messages.querySelectorAll('.message');
const messageSearch = document.querySelector('#message-search');

//THEME
const theme = document.querySelector("#theme");
const themeModal = document.querySelector(".customize-theme");
const fontSize = document.querySelectorAll(".choose-size span");
var root = document.querySelector(':root');
const colorPallet = document.querySelectorAll(".choose-color span");




//SIDEBAR

// Remove active class from all menu items
const removeActiveClass = () => {
    menuItems.forEach((item) => {
        item.classList.remove("active");
    });
};

menuItems.forEach((item) => {
    item.addEventListener("click", () => {
        removeActiveClass();
        item.classList.add("active");
        if (item.id === "notifications") {
            const popup = document.querySelector(".notification-popup");
            popup.style.display = popup.style.display === "block" ? "none" : "block";
            document.querySelector("#notifications .notification-count").style.display = "none";
        } else {
            document.querySelector(".notification-popup").style.display = "none";
        }
    });
});

// MESSAGES ==========================================
// Searches chats
const searchMessage = () => {
    const val = messageSearch.value.toLowerCase();
    message.forEach(user => {
        const nameElement = user.querySelector("h5");
        if (nameElement) {
            const name = nameElement.textContent.toLowerCase();
            user.style.display = name.includes(val) ? "flex" : "none";
        }
    });
};

// Add event listener for message search
if (messageSearch) {
    messageSearch.addEventListener('input', searchMessage);
}

// Highlight messages card when messages menu item is clicked
if (messagesNotification) {
    messagesNotification.addEventListener('click', () => {
        messages.style.boxShadow = "0 0 1rem var(--color-primary)";
        const notificationCount = messagesNotification.querySelector('.notification-count');
        if (notificationCount) {
            notificationCount.style.display = "none";
        }
        setTimeout(() => {
            messages.style.boxShadow = "none";
        }, 2000);
    });
}

// THEME =========================================
// Open theme modal
const openThemeModal = () => {
    themeModal.style.display = "grid";
}
// Close theme modal
const closeThemeModal = (e) => {
    if(e.target.classList.contains('customize-theme')) {
        themeModal.style.display = "none";
    }
}

// close theme modal
themeModal.addEventListener('click', closeThemeModal);

// open theme modal
theme.addEventListener('click', openThemeModal);


//=FONT SIZE===============================
// remove active class from spins or font size selectors
const removeSizeSelector = () => {
    fontSize.forEach(size => {
        size.classList.remove("active");
    });
}

fontSize.forEach(size => {
    size.addEventListener('click', () => {
        removeSizeSelector();
        let fontSize;
        size.classList.toggle("active");

        if(size.classList.contains("font-size-1")) {
            fontSize = "10px";
            root.style.setProperty('--sticky-top-left', '5.4rem');
            root.style.setProperty('--sticky-top-right', '5.4rem'); 
    } else if(size.classList.contains("font-size-2")) {
        fontSize = "13px";
        root.style.setProperty('--sticky-top-left', '5.4rem');
        root.style.setProperty('--sticky-top-right', '-7rem');
    } else if(size.classList.contains("font-size-3")) {
        fontSize = "16px";
        root.style.setProperty('--sticky-top-left', '2rem');
        root.style.setProperty('--sticky-top-right', '-17rem');
    } else if(size.classList.contains("font-size-4")) {
        fontSize = "19px";
        root.style.setProperty('--sticky-top-left', '2rem');
        root.style.setProperty('--sticky-top-right', '-27rem');
    } else if(size.classList.contains("font-size-5")) {
        fontSize = "22px";
        root.style.setProperty('--sticky-top-left', '2rem');
        root.style.setProperty('--sticky-top-right', '-37rem');
    } 

    // change font size of the root html element
    document.querySelector('html').style.fontSize = fontSize;
    });
    
});

// remove active class from color selectors
const changeActiveColorClass = () => {
    colorPallet.forEach(colorPicker => {
        colorPicker.classList.remove("active");
    });
}
// Change primary colors
colorPallet.forEach(color => {
    color.addEventListener('click', () => {
        let primary;
        // remove active class from colors
        changeActiveColorClass();
        if(color.classList.contains("color-1")) {
            primaryHue = 242;
        } else if(color.classList.contains("color-2")) {
            primaryHue = 52;
        } else if(color.classList.contains("color-3")) {
            primaryHue = 352;
        } else if(color.classList.contains("color-4")) {
            primaryHue = 152;
        } else if(color.classList.contains("color-5")) {
            primaryHue = 202;
        }
        color.classList.add("active");
        root.style.setProperty("--primary-color-hue", primaryHue);
    });
});

// Make sure these variables are defined at the top of your file
const bg1 = document.querySelector('.bg-1');
const bg2 = document.querySelector('.bg-2');
const bg3 = document.querySelector('.bg-3');

// theme BACKGROUND values
let lightColorLightness;
let darkColorLightness;
let whiteColorLightness;

// changes background color
const changeBG = () => {
    root.style.setProperty("--light-color-lightness", lightColorLightness);
    root.style.setProperty("--dark-color-lightness", darkColorLightness);
    root.style.setProperty("--white-color-lightness", whiteColorLightness);
}

// Change background colors
bg1.addEventListener('click', () => {
    // Reset to default values
    lightColorLightness = '95%';
    darkColorLightness = '17%';
    whiteColorLightness = '100%';
    
    // Update active classes
    bg1.classList.add("active");
    bg2.classList.remove("active");
    bg3.classList.remove("active");
    
    changeBG();
});

bg2.addEventListener('click', () => {
    darkColorLightness = '95%';
    whiteColorLightness = '10%';
    lightColorLightness = '0%';
    
    // Update active classes
    bg2.classList.add("active");
    bg1.classList.remove("active");
    bg3.classList.remove("active");
    
    changeBG();
});

// Add click handler for bg3
bg3.addEventListener('click', () => {
    // Set your dark theme values here
    darkColorLightness = '95%';
    whiteColorLightness = '10%';
    lightColorLightness = '0%';
    
    // Update active classes
    bg3.classList.add("active");
    bg1.classList.remove("active");
    bg2.classList.remove("active");
    
    changeBG();
});