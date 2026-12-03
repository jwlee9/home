const destination = new URL("../scheduler/", location.href);
destination.search = location.search;
destination.hash = location.hash;
location.replace(destination.href);
