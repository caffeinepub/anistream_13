import Map "mo:core/Map";
import Text "mo:core/Text";
import Array "mo:core/Array";
import Runtime "mo:core/Runtime";
import Order "mo:core/Order";
import Time "mo:core/Time";
import Nat "mo:core/Nat";
import Principal "mo:core/Principal";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";
import MixinStorage "blob-storage/Mixin";
import Storage "blob-storage/Storage";

actor {
  type AnimeGenre = {
    #action;
    #adventure;
    #fantasy;
    #comedy;
    #drama;
    #scienceFiction;
    #romance;
    #horror;
    #thriller;
  };

  type SeriesStatus = {
    #ongoing;
    #completed;
    #upcoming;
  };

  type AnimeSeries = {
    title : Text;
    description : Text;
    genre : AnimeGenre;
    year : Nat;
    coverImage : ?Storage.ExternalBlob;
    status : SeriesStatus;
  };

  module AnimeSeries {
    func compareByTitle(series1 : AnimeSeries, series2 : AnimeSeries) : Order.Order {
      Text.compare(series1.title, series2.title);
    };
  };

  type Episode = {
    seriesId : Nat;
    title : Text;
    episodeNumber : Nat;
    seasonNumber : Nat;
    description : Text;
    videoFile : ?Storage.ExternalBlob;
    duration : Nat;
    releaseDate : Time.Time;
  };

  module Episode {
    func compareByEpisodeNumber(ep1 : Episode, ep2 : Episode) : Order.Order {
      Nat.compare(ep1.episodeNumber, ep2.episodeNumber);
    };
  };

  public type UserProfile = {
    username : Text;
  };

  module UserProfile {
    public func compare(profile1 : UserProfile, profile2 : UserProfile) : Order.Order {
      Text.compare(profile1.username, profile2.username);
    };
  };

  // Storage
  let series = Map.empty<Nat, AnimeSeries>();
  let episodes = Map.empty<Nat, Episode>();
  let userProfiles = Map.empty<Principal, UserProfile>();
  let coverImages = Map.empty<Nat, Storage.ExternalBlob>();
  let movieVideos = Map.empty<Nat, Storage.ExternalBlob>();

  var nextSeriesId = 1;
  var nextEpisodeId = 1;
  var nextBlobId = 1;

  // Admin system
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // Blob Storage
  include MixinStorage();

  // Series management
  public shared ({ caller }) func addSeries(seriesInput : AnimeSeries) : async Nat {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can perform this action");
    };
    let id = nextSeriesId;
    nextSeriesId += 1;
    let newSeries = {
      seriesInput with
      coverImage = null;
    };
    series.add(id, newSeries);
    id;
  };

  public shared ({ caller }) func updateSeries(id : Nat, seriesInput : AnimeSeries) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can perform this action");
    };
    if (not series.containsKey(id)) { Runtime.trap("Series not found. ") };
    series.add(id, seriesInput);
  };

  public shared ({ caller }) func deleteSeries(id : Nat) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can perform this action");
    };
    series.remove(id);
  };

  // Episode management
  public shared ({ caller }) func addEpisode(episodeInput : Episode) : async Nat {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can perform this action");
    };
    let id = nextEpisodeId;
    nextEpisodeId += 1;
    let newEpisode = {
      episodeInput with
      videoFile = null;
    };
    episodes.add(id, newEpisode);
    id;
  };

  public shared ({ caller }) func updateEpisode(id : Nat, episodeInput : Episode) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can perform this action");
    };
    if (not episodes.containsKey(id)) { Runtime.trap("Episode not found") };
    episodes.add(id, episodeInput);
  };

  public shared ({ caller }) func deleteEpisode(id : Nat) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can perform this action");
    };
    episodes.remove(id);
  };

  // Public queries
  public query ({ caller }) func getAllSeries() : async [AnimeSeries] {
    series.values().toArray().sort(func(a, b) { Text.compare(a.title, b.title) });
  };

  public query ({ caller }) func getSeriesById(id : Nat) : async ?AnimeSeries {
    series.get(id);
  };

  public query ({ caller }) func getEpisodesBySeries(seriesId : Nat) : async [Episode] {
    episodes.values().toArray().filter(func(ep) { ep.seriesId == seriesId }).sort(func(a, b) { Nat.compare(a.episodeNumber, b.episodeNumber) });
  };

  public query ({ caller }) func searchSeriesByTitle(searchTerm : Text) : async [AnimeSeries] {
    series.values().toArray().filter(func(ser) { ser.title.toLower().contains(#text(searchTerm.toLower())) });
  };

  public query ({ caller }) func searchSeriesByGenre(genre : AnimeGenre) : async [AnimeSeries] {
    series.values().toArray().filter(func(ser) { ser.genre == genre });
  };

  // Blob Management - Admin only since only admins manage series/episodes
  public shared ({ caller }) func uploadCoverImage(image : Storage.ExternalBlob) : async Nat {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can perform this action");
    };
    let id = nextBlobId;
    nextBlobId += 1;
    coverImages.add(id, image);
    id;
  };

  public shared ({ caller }) func uploadMovieVideos(video : Storage.ExternalBlob) : async Nat {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can perform this action");
    };
    let id = nextBlobId;
    nextBlobId += 1;
    movieVideos.add(id, video);
    id;
  };

  public query ({ caller }) func getCoverImage(id : Nat) : async ?Storage.ExternalBlob {
    coverImages.get(id);
  };

  public query ({ caller }) func getMovieVideos(id : Nat) : async ?Storage.ExternalBlob {
    movieVideos.get(id);
  };

  // Admin query - upload stats
  public query ({ caller }) func getUploadStats() : async {
    totalSeries : Nat;
    totalEpisodes : Nat;
    totalStorageUsed : Nat;
  } {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can perform this action");
    };
    var totalStorage = 0;
    for (img in coverImages.values()) {
      totalStorage += img.size();
    };
    for (video in movieVideos.values()) {
      totalStorage += video.size();
    };
    {
      totalSeries = series.size();
      totalEpisodes = episodes.size();
      totalStorageUsed = totalStorage;
    };
  };

  // User Profile Management
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };
};
