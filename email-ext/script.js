alert("hi");

const observer = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
        const addedNodes = Array.from(mutation.addedNodes);

        const hasComposeElements = addedNodes.some(node => {
            if (node.nodeType === Node.ELEMENT_NODE) {
                return (
                    node.matches('.aDh,.btC,[role="dialog"]') ||
                    node.querySelector('.aDh,.btC,[role="dialog"]')
                );
            }
            return false;
        });

        if (hasComposeElements) {
            console.log('window detected');
            setTimeout(injectButton, 1000);
        }
    }
});

function createAIButton() {
    const button = document.createElement('div');
    button.className = 'T-I J-J5-Ji aoO v7 T-I-atl L3';
    button.style.marginRight = '8px';
    button.innerHTML = 'AI Reply';
    button.setAttribute('role', 'button');
    button.setAttribute('data-tooltip', 'Generate AI Reply');
    return button;

}

function getEmailContent() {
    const selectors = [
        '.h7',
        '.a3s.aiL',
        '.gmail_quote',
        '[role="presentation"]'  // fixed quote
    ];

    for (const selector of selectors) {
        const content = document.querySelector(selector);
        if (content) {
            return content.innerText.trim();
        }
    }
    return "";
}

function findComposeToolbar() {
    const selectors = [
        '.btC',
        '.aDh',
        '[role="toolbar"]',
        '.gU.Up'
    ];

    for (const selector of selectors) {
        const toolbar = document.querySelector(selector);
        if (toolbar) {
            return toolbar;
        }
    }
    return null;
}



function injectButton() {
    const existingButton = document.querySelector('.ai_button');
    if (existingButton) existingButton.remove();
    const toolbar = findComposeToolbar();
    if (!toolbar) {
        console.log('ToolBar not found');
        return;
    }
    console.log("Toolbar found, creating Ai button");
    const button = createAIButton();
    button.classList.add('ai_button')
    button.addEventListener('click', async () => {
        try {
            button.innerHTML = 'Generating';
            button.disabled = true;
            const emailContent = getEmailContent();
            const response = await fetch('http://localhost:8080/emails/generate', {
                method: 'POST',
                headers: {
                    'Content-type': 'application/json',
                },
                body: JSON.stringify({
                    "Tone": "professional",
                    "Content": emailContent
                })
            });
            if (!response.ok) {
                throw new Error('Api fail');
            }
            const data = await response.json();
            // console.log(data.generatedEmail);
            const composeBox = document.querySelector('[role="textbox"][g_editable="true"]');
            if (composeBox) {
                composeBox.focus();
                composeBox.innerText += data.generatedEmail;
            }
        }
        catch (error) {
            console.log(error)
            console.error("composebox Not found");
        }
        finally {
            button.innerHTML = 'AI Reply';
            button.disabled = false;
        }
    })
    toolbar.insertBefore(button, toolbar.firstChild);
}

observer.observe(document.body, {
    childList: true,
    subtree: true
});
