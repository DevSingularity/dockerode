function findIfImageExists(systemImages, image, tag) {
    let imageExists = false;
    for (const systemImage of systemImages) {
        for (const repoTag of systemImage.RepoTags) {
            if (repoTag === `${image}:${tag}`) {
                imageExists = true;
                return imageExists;
            }
        }
        if(imageExists) return true;
    }
    return imageExists;
};

export { findIfImageExists };