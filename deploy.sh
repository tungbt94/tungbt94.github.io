vuepress build

cd ./.vuepress/dist

git init

git remote add origin git@github.com:tungbt94/tungbt94.github.io.git

git add -A

git commit -m "deploy blog"

git push origin master -f
