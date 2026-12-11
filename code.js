figma.showUI(__html__, { themeColors: true });

const round = value => Number(value.toFixed(2));

const getTransform = node => {
    const transform = node?.transform3d;
    if (transform?.type !== "FIXED_ORDER" || transform.visible === false) return null;

    return {
        orientation: [0, 0, round(-node.rotation)],
        xRotation: round(-transform.rotateX),
        yRotation: round(-transform.rotateY),
        zRotation: round(transform.rotateZ)
    };
};

figma.ui.onmessage = ({ type }) => {
    if (type !== "get-three-d-transform") return;

    const transform = getTransform(figma.currentPage.selection[0]);
    if (!transform) {
        figma.notify("Select a layer with a 3D Transform");
        return;
    }

    figma.ui.postMessage({ transform });
};